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
    let board = [];
    let gridSize = 3;
    let streakToWin = 3;

    if (playerCount <= 2) {
        gridSize = 3;
        streakToWin = 3;
    } else if (playerCount <= 4) {
        gridSize = 6;
        streakToWin = 4;
    } else {
        gridSize = 8;
        streakToWin = 4;
    }

    function initGame() {
        gameActive = true;
        currentPlayerIdx = 0;
        board = Array(gridSize * gridSize).fill(null);
        particles.stop();

        renderScoreboard(players, currentPlayerIdx);
        updateTurnIndicator(players, currentPlayerIdx);

        const container = document.getElementById('game-board-container');
        container.innerHTML = '';

        const grid = document.createElement('div');
        grid.className = 'ttt-grid';
        grid.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
        grid.style.width = '100%';
        grid.style.maxWidth = '400px';

        for (let i = 0; i < board.length; i++) {
            const cell = document.createElement('div');
            cell.className = 'ttt-cell';
            cell.setAttribute('data-index', i);
            cell.addEventListener('click', (e) => handleCellClick(e));
            grid.appendChild(cell);
        }

        container.appendChild(grid);
    }

    function handleCellClick(e) {
        if (!gameActive) return;
        const cell = e.currentTarget;
        const idx = parseInt(cell.getAttribute('data-index'), 10);

        if (board[idx] !== null) return;

        const player = players[currentPlayerIdx];
        board[idx] = currentPlayerIdx;

        sound.playAction();

        cell.innerHTML = `
            <div class="ttt-symbol-wrapper" style="--cell-color: ${player.color}">
                <svg viewBox="0 0 512 512">${AVATARS[player.avatar]}</svg>
            </div>
        `;

        const winResult = checkWin();
        if (winResult) {
            gameActive = false;
            winResult.cells.forEach(cIdx => {
                const cellEl = document.querySelector(`.ttt-cell[data-index="${cIdx}"]`);
                if (cellEl) cellEl.classList.add('winning-cell');
            });
            
            players[currentPlayerIdx].score += 1;
            renderScoreboard(players, currentPlayerIdx);
            
            setTimeout(() => {
                showWinnerModal(currentPlayerIdx);
            }, 600);
        } else if (!board.includes(null)) {
            gameActive = false;
            setTimeout(() => {
                showWinnerModal(null, true);
            }, 500);
        } else {
            currentPlayerIdx = (currentPlayerIdx + 1) % playerCount;
            updateTurnIndicator(players, currentPlayerIdx);
        }
    }

    function checkWin() {
        const size = gridSize;
        const streak = streakToWin;

        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                const playerIdx = board[r * size + c];
                if (playerIdx === null) continue;

                if (c + streak <= size) {
                    let win = true;
                    const cells = [];
                    for (let k = 0; k < streak; k++) {
                        cells.push(r * size + (c + k));
                        if (board[r * size + (c + k)] !== playerIdx) { win = false; break; }
                    }
                    if (win) return { playerIdx, cells };
                }

                if (r + streak <= size) {
                    let win = true;
                    const cells = [];
                    for (let k = 0; k < streak; k++) {
                        cells.push((r + k) * size + c);
                        if (board[(r + k) * size + c] !== playerIdx) { win = false; break; }
                    }
                    if (win) return { playerIdx, cells };
                }

                if (r + streak <= size && c + streak <= size) {
                    let win = true;
                    const cells = [];
                    for (let k = 0; k < streak; k++) {
                        cells.push((r + k) * size + (c + k));
                        if (board[(r + k) * size + (c + k)] !== playerIdx) { win = false; break; }
                    }
                    if (win) return { playerIdx, cells };
                }

                if (r - streak + 1 >= 0 && c + streak <= size) {
                    let win = true;
                    const cells = [];
                    for (let k = 0; k < streak; k++) {
                        cells.push((r - k) * size + (c + k));
                        if (board[(r - k) * size + (c + k)] !== playerIdx) { win = false; break; }
                    }
                    if (win) return { playerIdx, cells };
                }
            }
        }
        return null;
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
            descEl.innerText = "Perfect deadlock. No champion declared.";
            overlay.setAttribute('style', '--winner-color: #8fa0dd');
            svgEl.innerHTML = AVATARS.joystick;
        } else {
            const winner = players[winnerIdx];
            sound.playWin();
            particles.triggerCelebration();

            titleEl.innerText = `${winner.name} Wins!`;
            titleEl.style.color = winner.color;
            titleEl.style.textShadow = `0 0 10px ${winner.color}`;
            descEl.innerText = "Simulation completed successfully.";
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
