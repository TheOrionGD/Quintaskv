document.addEventListener('DOMContentLoaded', () => {
    const sound = new AudioSynthesizer();
    const particles = new ParticleSystem('celebration-canvas');

    // Load configurations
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
    let isFlashing = false;

    const gridSize = 6;
    let safePath = [];
    let revealedPath = new Set();
    let playerPositions = Array(playerCount).fill(null); // Stores "r,c" coordinates or null

    // Generates a connected safe path from row 5 (bottom) to row 0 (top)
    function generateSafePath() {
        const path = [];
        let r = 5;
        let c = Math.floor(Math.random() * gridSize);
        path.push(`${r},${c}`);

        while (r > 0) {
            const rand = Math.random();
            // 35% chance to slide left, 35% right, 30% to advance upward
            if (rand < 0.35 && c > 0 && !path.includes(`${r},${c - 1}`)) {
                c--;
            } else if (rand < 0.70 && c < gridSize - 1 && !path.includes(`${r},${c + 1}`)) {
                c++;
            } else {
                r--;
            }
            const coord = `${r},${c}`;
            if (!path.includes(coord)) {
                path.push(coord);
            }
        }
        return path;
    }

    function initGame() {
        gameActive = true;
        currentPlayerIdx = 0;
        isFlashing = false;
        playerPositions.fill(null);
        revealedPath.clear();
        safePath = generateSafePath();
        particles.stop();

        // Build Sidebar indicators and text announcer
        renderScoreboard(players, currentPlayerIdx);
        updateTurnIndicator(players, currentPlayerIdx);

        // Build grid tiles
        const container = document.getElementById('game-board-container');
        container.innerHTML = '';

        const grid = document.createElement('div');
        grid.className = 'maze-grid';
        grid.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
        grid.style.width = '100%';
        grid.style.maxWidth = '380px';

        for (let r = 0; r < gridSize; r++) {
            for (let c = 0; c < gridSize; c++) {
                const tile = document.createElement('div');
                tile.className = 'maze-tile';
                tile.setAttribute('data-coord', `${r},${c}`);
                
                if (r === 5) tile.classList.add('start-row');
                if (r === 0) tile.classList.add('exit-row');

                tile.addEventListener('click', (e) => handleTileClick(e));
                grid.appendChild(tile);
            }
        }

        container.appendChild(grid);

        // Auto-flash safe path on start
        flashSafePath();
    }

    // Phase 1: Sequence path flashing to players
    async function flashSafePath() {
        if (isFlashing) return;
        isFlashing = true;
        document.getElementById('btn-show-path').setAttribute('disabled', 'true');

        // Reset tiles classes
        document.querySelectorAll('.maze-tile').forEach(tile => {
            tile.classList.remove('correct-path', 'flash-show');
            tile.classList.add('locked');
        });

        // Flash sequence step-by-step
        for (let i = 0; i < safePath.length; i++) {
            const coord = safePath[i];
            const tile = document.querySelector(`.maze-tile[data-coord="${coord}"]`);
            if (tile) {
                sound.playTick();
                tile.classList.add('flash-show');
                await new Promise(resolve => setTimeout(resolve, 280));
                tile.classList.remove('flash-show');
                await new Promise(resolve => setTimeout(resolve, 100));
            }
        }

        // Re-enable clicks and recover revealed paths
        document.querySelectorAll('.maze-tile').forEach(tile => {
            tile.classList.remove('locked');
            const coord = tile.getAttribute('data-coord');
            if (revealedPath.has(coord)) {
                tile.classList.add('correct-path');
            }
        });

        isFlashing = false;
        document.getElementById('btn-show-path').removeAttribute('disabled');
        renderPlayerTokens();
    }

    function renderPlayerTokens() {
        // Clear old token nodes
        document.querySelectorAll('.maze-tile').forEach(tile => {
            const wrapper = tile.querySelector('.maze-token-wrapper');
            if (wrapper) wrapper.remove();
        });

        // Append active tokens to cells
        playerPositions.forEach((pos, idx) => {
            if (pos !== null) {
                const tile = document.querySelector(`.maze-tile[data-coord="${pos}"]`);
                if (tile) {
                    const player = players[idx];
                    const wrapper = document.createElement('div');
                    wrapper.className = 'maze-token-wrapper';
                    wrapper.style.setProperty('--token-color', player.color);
                    wrapper.innerHTML = `<svg viewBox="0 0 512 512">${AVATARS[player.avatar]}</svg>`;
                    tile.appendChild(wrapper);
                }
            }
        });
    }

    async function handleTileClick(e) {
        if (!gameActive || isFlashing) return;
        const tile = e.currentTarget;
        if (tile.classList.contains('locked')) return;

        const targetCoord = tile.getAttribute('data-coord');
        const [targetR, targetC] = targetCoord.split(',').map(Number);
        
        const currentCoord = playerPositions[currentPlayerIdx];

        // Step rules checks:
        // If not on board yet: must step on bottom row (row 5)
        // If on board: must step to an adjacent cell (distance <= 1)
        if (currentCoord === null) {
            if (targetR !== 5) {
                // Must click bottom row
                return;
            }
        } else {
            const [currR, currC] = currentCoord.split(',').map(Number);
            const rDist = Math.abs(currR - targetR);
            const cDist = Math.abs(currC - targetC);
            if (rDist > 1 || cDist > 1 || (rDist === 0 && cDist === 0)) {
                // Not adjacent
                return;
            }
        }

        // Lock grid clicks temporarily during verification delay
        document.querySelectorAll('.maze-tile').forEach(t => t.classList.add('locked'));

        // Check safe path connection
        if (safePath.includes(targetCoord)) {
            // Correct step
            sound.playAction();
            playerPositions[currentPlayerIdx] = targetCoord;
            revealedPath.add(targetCoord);
            tile.classList.add('correct-path');

            renderPlayerTokens();

            // Re-unlock
            document.querySelectorAll('.maze-tile').forEach(t => t.classList.remove('locked'));

            // Check exit reach
            if (targetR === 0) {
                gameActive = false;
                players[currentPlayerIdx].score += 10;
                renderScoreboard(players, currentPlayerIdx);
                setTimeout(() => {
                    showWinnerModal(currentPlayerIdx);
                }, 400);
                return;
            }

            // Correct step lets the player retain turn to step again! (Highly intense)
            // Announce current state
            updateTurnIndicator(players, currentPlayerIdx);
        } else {
            // Incorrect step (Explode / Glitch reset)
            sound.playFail();
            tile.classList.add('incorrect-path');

            // Wait 600ms for shake animation to complete
            await new Promise(resolve => setTimeout(resolve, 600));

            tile.classList.remove('incorrect-path');
            
            // Reset player back to bottom/null
            playerPositions[currentPlayerIdx] = null;
            renderPlayerTokens();

            // Re-unlock
            document.querySelectorAll('.maze-tile').forEach(t => t.classList.remove('locked'));

            // Turn shifts to next player
            currentPlayerIdx = (currentPlayerIdx + 1) % playerCount;
            updateTurnIndicator(players, currentPlayerIdx);
        }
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
        descEl.innerText = "Chrono Maze successfully navigated. memory limits cleared.";
        overlay.setAttribute('style', `--winner-color: ${winner.color}`);
        svgEl.innerHTML = AVATARS[winner.avatar];

        overlay.style.display = 'flex';
    }

    // Modal controls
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

    // Console controls
    document.getElementById('btn-restart-game').addEventListener('click', () => {
        sound.playSelect();
        initGame();
    });

    document.getElementById('btn-abort-game').addEventListener('click', () => {
        sound.playSelect();
        particles.stop();
        window.location.href = 'index.html';
    });

    document.getElementById('btn-show-path').addEventListener('click', () => {
        sound.playSelect();
        flashSafePath();
    });

    bindLogoHomeClick(sound);

    // Run first time
    initGame();
});
