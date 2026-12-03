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

    let rows = 3;
    let cols = 3;
    const boxWidth = 60;
    let hLines = {};
    let vLines = {};

    if (playerCount <= 2) {
        rows = 3;
        cols = 3;
    } else if (playerCount <= 4) {
        rows = 4;
        cols = 4;
    } else {
        rows = 5;
        cols = 5;
    }

    function initGame() {
        gameActive = true;
        currentPlayerIdx = 0;
        hLines = {};
        vLines = {};
        particles.stop();

        players.forEach(p => p.score = 0);

        renderScoreboard(players, currentPlayerIdx);
        updateTurnIndicator(players, currentPlayerIdx);

        const container = document.getElementById('game-board-container');
        container.innerHTML = '';

        const boardWrapper = document.createElement('div');
        boardWrapper.className = 'dots-board';

        const containerWidth = cols * boxWidth;
        const containerHeight = rows * boxWidth;

        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'dots-container';
        dotsContainer.style.width = `${containerWidth}px`;
        dotsContainer.style.height = `${containerHeight}px`;

        for (let r = 0; r <= rows; r++) {
            for (let c = 0; c < cols; c++) {
                hLines[`${r},${c}`] = null;
                
                const line = document.createElement('div');
                line.className = 'dot-line horizontal';
                line.style.left = `${c * boxWidth + 6}px`;
                line.style.top = `${r * boxWidth}px`;
                line.style.width = `${boxWidth - 12}px`;
                line.setAttribute('data-coord', `${r},${c}`);
                line.addEventListener('click', (e) => handleLineClick(e, 'h'));
                dotsContainer.appendChild(line);
            }
        }

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c <= cols; c++) {
                vLines[`${r},${c}`] = null;

                const line = document.createElement('div');
                line.className = 'dot-line vertical';
                line.style.left = `${c * boxWidth}px`;
                line.style.top = `${r * boxWidth + 6}px`;
                line.style.height = `${boxWidth - 12}px`;
                line.setAttribute('data-coord', `${r},${c}`);
                line.addEventListener('click', (e) => handleLineClick(e, 'v'));
                dotsContainer.appendChild(line);
            }
        }

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const box = document.createElement('div');
                box.className = 'dots-box';
                box.style.left = `${c * boxWidth + (boxWidth / 2)}px`;
                box.style.top = `${r * boxWidth + (boxWidth / 2)}px`;
                box.style.width = `${boxWidth - 8}px`;
                box.style.height = `${boxWidth - 8}px`;
                box.id = `box-${r}-${c}`;
                dotsContainer.appendChild(box);
            }
        }

        for (let r = 0; r <= rows; r++) {
            for (let c = 0; c <= cols; c++) {
                const dot = document.createElement('div');
                dot.className = 'dot-node';
                dot.style.left = `${c * boxWidth}px`;
                dot.style.top = `${r * boxWidth}px`;
                dotsContainer.appendChild(dot);
            }
        }

        boardWrapper.appendChild(dotsContainer);
        container.appendChild(boardWrapper);
    }

    function handleLineClick(e, type) {
        if (!gameActive) return;
        const lineEl = e.target;
        if (lineEl.classList.contains('claimed')) return;

        const coord = lineEl.getAttribute('data-coord');
        const player = players[currentPlayerIdx];

        sound.playAction();

        if (type === 'h') {
            hLines[coord] = currentPlayerIdx;
        } else {
            vLines[coord] = currentPlayerIdx;
        }

        lineEl.classList.add('claimed');
        lineEl.style.setProperty('--line-color', player.color);

        const completedBoxes = checkAndClaimBoxes();

        if (completedBoxes > 0) {
            sound.playScore();
            
            players[currentPlayerIdx].score += completedBoxes;
            const scoreSpan = document.getElementById(`score-val-${currentPlayerIdx}`);
            if (scoreSpan) {
                scoreSpan.innerText = `Score: ${players[currentPlayerIdx].score}`;
            }

            if (isBoardComplete()) {
                gameActive = false;
                
                let highest = -1;
                let winnerIdx = 0;
                let isDraw = false;

                players.forEach((p, idx) => {
                    if (p.score > highest) {
                        highest = p.score;
                        winnerIdx = idx;
                        isDraw = false;
                    } else if (p.score === highest) {
                        isDraw = true;
                    }
                });

                setTimeout(() => {
                    showWinnerModal(winnerIdx, isDraw);
                }, 500);
            }
        } else {
            currentPlayerIdx = (currentPlayerIdx + 1) % playerCount;
            updateTurnIndicator(players, currentPlayerIdx);
        }
    }

    function checkAndClaimBoxes() {
        const player = players[currentPlayerIdx];
        let claimedCount = 0;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const boxEl = document.getElementById(`box-${r}-${c}`);
                if (boxEl && !boxEl.classList.contains('claimed')) {
                    const top = hLines[`${r},${c}`];
                    const bottom = hLines[`${r+1},${c}`];
                    const left = vLines[`${r},${c}`];
                    const right = vLines[`${r},${c+1}`];

                    if (top !== null && bottom !== null && left !== null && right !== null) {
                        boxEl.classList.add('claimed');
                        boxEl.style.setProperty('--box-bg-color', `${player.color}1c`);
                        boxEl.style.setProperty('--box-border-color', player.color);
                        boxEl.innerHTML = `<svg class="dots-box-icon" viewBox="0 0 512 512">${AVATARS[player.avatar]}</svg>`;
                        claimedCount++;
                    }
                }
            }
        }
        return claimedCount;
    }

    function isBoardComplete() {
        const hComplete = Object.values(hLines).every(v => v !== null);
        const vComplete = Object.values(vLines).every(v => v !== null);
        return hComplete && vComplete;
    }

    function showWinnerModal(winnerIdx, isDraw = false) {
        const overlay = document.getElementById('winner-overlay');
        const titleEl = document.getElementById('winner-display-name');
        const descEl = document.getElementById('winner-display-desc');
        const svgEl = document.getElementById('winner-avatar-svg');

        if (isDraw) {
            sound.playFail();
            titleEl.innerText = "Match Draw!";
            titleEl.style.color = "#8fa0dd";
            titleEl.style.textShadow = "none";
            descEl.innerText = "Perfect draw. No champion declared.";
            overlay.setAttribute('style', '--winner-color: #8fa0dd');
            svgEl.innerHTML = AVATARS.joystick;
        } else {
            const winner = players[winnerIdx];
            sound.playWin();
            particles.triggerCelebration();

            titleEl.innerText = `${winner.name} Wins!`;
            titleEl.style.color = winner.color;
            titleEl.style.textShadow = `0 0 10px ${winner.color}`;
            descEl.innerText = "Simulation concluded. Territory supremacy established.";
            overlay.setAttribute('style', `--winner-color: ${winner.color}`);
            svgEl.innerHTML = AVATARS[winner.avatar];
        }

        overlay.style.display = 'flex';
    }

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
