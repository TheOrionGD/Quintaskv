document.addEventListener('DOMContentLoaded', () => {
    const sound = new AudioSynthesizer();
    const particles = new ParticleSystem('celebration-canvas');

    const playersRaw = sessionStorage.getItem('players');
    const playerCountRaw = sessionStorage.getItem('playerCount');

    if (!playersRaw || !playerCountRaw) {
        window.location.href = 'index.html';
        return;
    }

    const players = JSON.parse(playersRaw);
    const playerCount = parseInt(playerCountRaw, 10);
    
    let currentPlayerIdx = 0;
    let gameActive = true;

    const boardSize = 40;
    const playerPositions = Array(playerCount).fill(1); // Start positions

    const specialTiles = {
        5: { type: 'boost', shift: 3, msg: 'GRAVITY SLINGSHOT! Forward 3.' },
        12: { type: 'boost', shift: 4, msg: 'LIGHTSPEED SHIFT! Forward 4.' },
        24: { type: 'boost', shift: 3, msg: 'QUANTUM REACH! Forward 3.' },
        8: { type: 'trap', shift: -3, msg: 'BLACK HOLE GRAVITY! Back 3.' },
        19: { type: 'trap', shift: -4, msg: 'SYSTEM GLITCH! Back 4.' },
        31: { type: 'trap', shift: -3, msg: 'EMP FIELD! Back 3.' },
        15: { type: 'teleport', msg: 'CHRONO FLIP! Swap with leading player.' },
        28: { type: 'teleport', msg: 'DIMENSIONAL TUNNEL! Swap with leading player.' }
    };

    function initGame() {
        gameActive = true;
        currentPlayerIdx = 0;
        particles.stop();

        // Reset positions
        playerPositions.fill(1);
        players.forEach(p => p.score = 0);

        // Scoreboard and announcements
        renderScoreboard(players, currentPlayerIdx);
        updateTurnIndicator(players, currentPlayerIdx);

        // Render serpent grid board
        const container = document.getElementById('game-board-container');
        container.innerHTML = '';

        const wrapper = document.createElement('div');
        wrapper.className = 'dice-race-wrapper';

        const boardGrid = document.createElement('div');
        boardGrid.className = 'dice-race-board';

        // Serpentine row layouts (5 rows, 8 columns)
        const pathOrder = [];
        const rows = 5;
        const cols = 8;

        for (let r = 0; r < rows; r++) {
            const rowArr = [];
            for (let c = 0; c < cols; c++) {
                let tileNum = 0;
                if (r === 4) {
                    tileNum = c + 1;
                } else if (r === 3) {
                    tileNum = 16 - c;
                } else if (r === 2) {
                    tileNum = 17 + c;
                } else if (r === 1) {
                    tileNum = 32 - c;
                } else if (r === 0) {
                    tileNum = 33 + c;
                }
                rowArr.push(tileNum);
            }
            pathOrder.push(rowArr);
        }

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const tileNum = pathOrder[r][c];
                const tile = document.createElement('div');
                tile.className = 'race-tile';
                tile.id = `race-tile-${tileNum}`;
                tile.innerHTML = `<div class="race-tile-number">${tileNum}</div>`;

                if (tileNum === 1) {
                    tile.classList.add('tile-start');
                } else if (tileNum === 40) {
                    tile.classList.add('tile-finish');
                } else if (specialTiles[tileNum]) {
                    tile.classList.add('special-tile');
                    const spec = specialTiles[tileNum];
                    if (spec.type === 'boost') tile.classList.add('tile-boost');
                    if (spec.type === 'trap') tile.classList.add('tile-trap');
                    if (spec.type === 'teleport') tile.classList.add('tile-teleport');
                }

                const tokensDiv = document.createElement('div');
                tokensDiv.className = 'tile-tokens-container';
                tokensDiv.id = `tokens-container-${tileNum}`;
                tile.appendChild(tokensDiv);

                boardGrid.appendChild(tile);
            }
        }

        wrapper.appendChild(boardGrid);

        // Render Cube Roll Controls
        const diceController = document.createElement('div');
        diceController.className = 'dice-action-area';
        diceController.innerHTML = `
            <div class="dice-container">
                <div class="dice-cube" id="dice-cube" data-value="1">
                    <div class="dice-face" style="transform: rotateY(0deg) translateZ(30px)">1</div>
                    <div class="dice-face" style="transform: rotateY(90deg) translateZ(30px)">5</div>
                    <div class="dice-face" style="transform: rotateY(180deg) translateZ(30px)">6</div>
                    <div class="dice-face" style="transform: rotateY(-90deg) translateZ(30px)">2</div>
                    <div class="dice-face" style="transform: rotateX(90deg) translateZ(30px)">3</div>
                    <div class="dice-face" style="transform: rotateX(-90deg) translateZ(30px)">4</div>
                </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:4px;">
                <span class="dice-label">Command Roll</span>
                <span class="dice-value-text" id="dice-status-val">PRESS CUBE</span>
            </div>
        `;

        wrapper.appendChild(diceController);
        container.appendChild(wrapper);

        // Bind dice actions
        document.getElementById('dice-cube').addEventListener('click', () => rollDice());

        // Initial token placement
        renderPlayerTokens();
    }

    function renderPlayerTokens() {
        for (let i = 1; i <= boardSize; i++) {
            const container = document.getElementById(`tokens-container-${i}`);
            if (container) container.innerHTML = '';
        }

        playerPositions.forEach((pos, idx) => {
            const player = players[idx];
            const token = document.createElement('div');
            token.className = 'race-token';
            token.setAttribute('style', `--token-color: ${player.color}`);
            token.id = `player-token-${idx}`;

            const container = document.getElementById(`tokens-container-${pos}`);
            if (container) container.appendChild(token);
        });
    }

    async function rollDice() {
        if (!gameActive) return;
        const cube = document.getElementById('dice-cube');
        const textVal = document.getElementById('dice-status-val');

        if (cube.classList.contains('shaking')) return;

        sound.playDice();
        cube.classList.add('shaking');
        textVal.innerText = 'CYCLES...';

        await new Promise(resolve => setTimeout(resolve, 750));

        cube.classList.remove('shaking');
        const rollVal = Math.floor(Math.random() * 6) + 1;
        cube.setAttribute('data-value', rollVal);
        textVal.innerText = `ROLLED ${rollVal}`;

        await movePlayer(currentPlayerIdx, rollVal);
    }

    async function movePlayer(playerIdx, steps) {
        let currentPos = playerPositions[playerIdx];
        const targetPos = Math.min(currentPos + steps, boardSize);

        while (currentPos < targetPos) {
            currentPos++;
            playerPositions[playerIdx] = currentPos;
            renderPlayerTokens();
            sound.playAction();
            await new Promise(resolve => setTimeout(resolve, 180));
        }

        if (currentPos >= boardSize) {
            gameActive = false;
            setTimeout(() => {
                showWinnerModal(playerIdx);
            }, 300);
            return;
        }

        // Tile modifiers checking
        const special = specialTiles[currentPos];
        if (special) {
            await new Promise(resolve => setTimeout(resolve, 350));

            if (special.type === 'boost') {
                sound.playScore();
                document.getElementById('dice-status-val').innerText = 'BOOSTED!';
                
                let shiftPos = Math.min(currentPos + special.shift, boardSize);
                playerPositions[playerIdx] = shiftPos;
                renderPlayerTokens();
                sound.playAction();

                if (shiftPos >= boardSize) {
                    gameActive = false;
                    showWinnerModal(playerIdx);
                    return;
                }
            } else if (special.type === 'trap') {
                sound.playFail();
                document.getElementById('dice-status-val').innerText = 'TRAPPED!';
                
                let shiftPos = Math.max(currentPos + special.shift, 1);
                playerPositions[playerIdx] = shiftPos;
                renderPlayerTokens();
                sound.playAction();
            } else if (special.type === 'teleport') {
                let leadingIdx = playerIdx;
                let maxPos = -1;

                playerPositions.forEach((pos, idx) => {
                    if (idx !== playerIdx && pos > maxPos) {
                        maxPos = pos;
                        leadingIdx = idx;
                    }
                });

                if (maxPos > currentPos) {
                    sound.playScore();
                    document.getElementById('dice-status-val').innerText = 'WARPED!';

                    playerPositions[playerIdx] = maxPos;
                    playerPositions[leadingIdx] = currentPos;
                    renderPlayerTokens();

                    if (maxPos >= boardSize) {
                        gameActive = false;
                        showWinnerModal(playerIdx);
                        return;
                    }
                }
            }

            await new Promise(resolve => setTimeout(resolve, 400));
        }

        // Advance turn
        currentPlayerIdx = (currentPlayerIdx + 1) % playerCount;
        updateTurnIndicator(players, currentPlayerIdx);
    }

    function showWinnerModal(winnerIdx) {
        const overlay = document.getElementById('winner-overlay');
        const titleEl = document.getElementById('winner-display-name');
        const descEl = document.getElementById('winner-display-desc');
        const svgEl = document.getElementById('winner-avatar-svg');

        const winner = players[winnerIdx];
        sound.playWin();
        particles.triggerCelebration();

        titleEl.innerText = `${winner.name} Wins!`;
        titleEl.style.color = winner.color;
        titleEl.style.textShadow = `0 0 10px ${winner.color}`;
        descEl.innerText = "Simulation concluded. Board race complete.";
        overlay.setAttribute('style', `--winner-color: ${winner.color}`);
        svgEl.innerHTML = AVATARS[winner.avatar];

        overlay.style.display = 'flex';
    }

    // Modal buttons
    document.getElementById('btn-winner-restart').addEventListener('click', () => {
        sound.playSelect();
        document.getElementById('winner-overlay').style.display = 'none';
        initGame();
    });

    document.getElementById('btn-winner-quit').addEventListener('click', () => {
        sound.playSelect();
        document.getElementById('winner-overlay').style.display = 'none';
        window.location.href = 'index.html';
    });

    // Console buttons
    document.getElementById('btn-restart-game').addEventListener('click', () => {
        sound.playSelect();
        initGame();
    });

    document.getElementById('btn-abort-game').addEventListener('click', () => {
        sound.playSelect();
        particles.stop();
        window.location.href = 'index.html';
    });

    bindLogoHomeClick(sound);
    initGame();
});
