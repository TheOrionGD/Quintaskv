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

    let gameActive = true;
    let roundActive = false; // True only when reactor is fired (Ready state)
    let startTime = 0;
    let targetPlayerIdx = -1;
    let nextRoundTimeout = null;
    let reactorFlashTimeout = null;

    function initGame() {
        gameActive = true;
        roundActive = false;
        startTime = 0;
        targetPlayerIdx = -1;
        particles.stop();

        if (nextRoundTimeout) clearTimeout(nextRoundTimeout);
        if (reactorFlashTimeout) clearTimeout(reactorFlashTimeout);

        // Reset scores
        players.forEach(p => p.score = 0);

        // Render scoreboard sidebar
        renderScoreboard(players, -1); // No active turn indicator since reflex is real-time!
        
        // Remove turn text announcer (reflex is simultaneous!)
        const announcer = document.getElementById('active-turn-announcer');
        if (announcer) {
            announcer.innerHTML = "Reflex Arena: First to <span style='color: var(--neon-red); text-shadow: var(--glow-red);'>50 Points</span> Wins!";
        }

        // Render player click pads
        const container = document.getElementById('reflex-buttons-container');
        container.innerHTML = '';

        players.forEach((p, idx) => {
            const pad = document.createElement('div');
            pad.className = 'reflex-player-pad';
            pad.setAttribute('style', `--player-color: ${p.color}`);
            pad.setAttribute('data-index', idx);
            pad.innerHTML = `
                <svg class="reflex-pad-avatar" viewBox="0 0 512 512">${AVATARS[p.avatar]}</svg>
                <div class="reflex-pad-name">${p.name}</div>
            `;
            pad.addEventListener('click', () => handlePadClick(idx));
            container.appendChild(pad);
        });

        resetReactorToIdle();
        
        // Start first round loop after 2 seconds
        nextRoundTimeout = setTimeout(() => triggerWaitPhase(), 2000);
    }

    function resetReactorToIdle() {
        const reactor = document.getElementById('reactor-module');
        const text = document.getElementById('reactor-indicator-text');
        const icon = document.getElementById('reactor-icon-container');

        reactor.className = 'reactor-module state-idle';
        text.innerText = 'WAITING REACTOR';
        icon.innerHTML = '';
    }

    // Phase 1: Wait. Yellow warning state
    function triggerWaitPhase() {
        if (!gameActive) return;
        roundActive = false;
        
        const reactor = document.getElementById('reactor-module');
        const text = document.getElementById('reactor-indicator-text');
        const icon = document.getElementById('reactor-icon-container');

        reactor.className = 'reactor-module state-wait';
        text.innerText = 'PREPARING CHARGE...';
        icon.innerHTML = '';

        // Random delay between 1.8s and 4.0s before firing
        const randomDelay = 1800 + Math.random() * 2200;
        nextRoundTimeout = setTimeout(() => fireReactor(), randomDelay);
    }

    // Phase 2: Ready. Green glow with target avatar
    function fireReactor() {
        if (!gameActive) return;
        
        targetPlayerIdx = Math.floor(Math.random() * playerCount);
        const targetPlayer = players[targetPlayerIdx];

        const reactor = document.getElementById('reactor-module');
        const text = document.getElementById('reactor-indicator-text');
        const icon = document.getElementById('reactor-icon-container');

        reactor.className = 'reactor-module state-ready';
        reactor.setAttribute('style', `--reactor-color: ${targetPlayer.color}`);
        text.innerText = `HIT: ${targetPlayer.name}`;
        icon.innerHTML = `<svg viewBox="0 0 512 512">${AVATARS[targetPlayer.avatar]}</svg>`;

        sound.playTick(); // Loud beep
        startTime = performance.now();
        roundActive = true;
    }

    function handlePadClick(clickerIdx) {
        if (!gameActive) return;

        const player = players[clickerIdx];

        if (roundActive) {
            // Reactor is currently Fired (Ready state)
            if (clickerIdx === targetPlayerIdx) {
                // Correct click!
                roundActive = false;
                const reactionTime = performance.now() - startTime;

                let pointsEarned = 5;
                let speedRating = "GOOD";

                if (reactionTime < 300) {
                    pointsEarned = 20;
                    speedRating = "ULTRA REFLEX!";
                    sound.playScore();
                } else if (reactionTime < 600) {
                    pointsEarned = 10;
                    speedRating = "EXCELLENT SPEED";
                    sound.playAction();
                } else {
                    sound.playAction();
                }

                // Award points
                players[clickerIdx].score += pointsEarned;
                renderScoreboard(players, -1);

                // Show performance in reactor
                const reactor = document.getElementById('reactor-module');
                const text = document.getElementById('reactor-indicator-text');
                reactor.className = 'reactor-module state-ready';
                reactor.setAttribute('style', `--reactor-color: ${player.color}`);
                text.innerText = `${reactionTime.toFixed(0)} MS - ${speedRating}`;

                // Lock click pads temporarily
                document.querySelectorAll('.reflex-player-pad').forEach(pad => pad.classList.add('locked'));

                // Verify win threshold (50 points)
                if (players[clickerIdx].score >= 50) {
                    gameActive = false;
                    setTimeout(() => {
                        showWinnerModal(clickerIdx);
                    }, 800);
                } else {
                    // Next round loop
                    nextRoundTimeout = setTimeout(() => {
                        document.querySelectorAll('.reflex-player-pad').forEach(pad => pad.classList.remove('locked'));
                        triggerWaitPhase();
                    }, 1800);
                }
            } else {
                // Misclick! Clicked when it was someone else's target
                sound.playFail();
                players[clickerIdx].score = Math.max(0, players[clickerIdx].score - 5);
                renderScoreboard(players, -1);

                // Glitch flash reactor screen
                const reactor = document.getElementById('reactor-module');
                const text = document.getElementById('reactor-indicator-text');
                
                const oldClass = reactor.className;
                const oldText = text.innerText;

                reactor.className = 'reactor-module state-glitch';
                text.innerText = `${player.name} MISFIRE! -5`;

                // Lock clicks during glitch freeze (600ms)
                document.querySelectorAll('.reflex-player-pad').forEach(pad => pad.classList.add('locked'));

                reactorFlashTimeout = setTimeout(() => {
                    document.querySelectorAll('.reflex-player-pad').forEach(pad => pad.classList.remove('locked'));
                    reactor.className = oldClass;
                    text.innerText = oldText;
                }, 600);
            }
        } else {
            // Early click (False start!)
            sound.playFail();
            players[clickerIdx].score = Math.max(0, players[clickerIdx].score - 5);
            renderScoreboard(players, -1);

            // Glitch flash
            if (nextRoundTimeout) clearTimeout(nextRoundTimeout);

            const reactor = document.getElementById('reactor-module');
            const text = document.getElementById('reactor-indicator-text');

            reactor.className = 'reactor-module state-glitch';
            text.innerText = `${player.name} FALSE START! -5`;

            document.querySelectorAll('.reflex-player-pad').forEach(pad => pad.classList.add('locked'));

            reactorFlashTimeout = setTimeout(() => {
                document.querySelectorAll('.reflex-player-pad').forEach(pad => pad.classList.remove('locked'));
                resetReactorToIdle();
                // Re-trigger wait timer
                nextRoundTimeout = setTimeout(() => triggerWaitPhase(), 1200);
            }, 600);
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
        descEl.innerText = "Reflex threshold achieved. Champion neural speed logged.";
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

    // Sidebar buttons
    document.getElementById('btn-restart-game').addEventListener('click', () => {
        sound.playSelect();
        initGame();
    });

    document.getElementById('btn-abort-game').addEventListener('click', () => {
        sound.playSelect();
        particles.stop();
        if (nextRoundTimeout) clearTimeout(nextRoundTimeout);
        if (reactorFlashTimeout) clearTimeout(reactorFlashTimeout);
        window.location.href = 'index.html';
    });

    bindLogoHomeClick(sound);

    // Initial load
    initGame();
});
