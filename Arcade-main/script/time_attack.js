document.addEventListener('DOMContentLoaded', () => {
    const sound = new AudioSynthesizer();
    const particles = new ParticleSystem('celebration-canvas');

    // Retrieve settings
    const playersRaw = sessionStorage.getItem('players');
    const playerCountRaw = sessionStorage.getItem('playerCount');

    if (!playersRaw || !playerCountRaw) {
        window.location.href = 'index.html';
        return;
    }

    const players = JSON.parse(playersRaw);
    const playerCount = parseInt(playerCountRaw, 10);
    
    // Core game state
    let gameActive = true;
    let typingActive = false;
    let turnTransitioning = false;
    let currentPlayerIdx = 0;
    let currentRound = 1;
    const maxRounds = 3;

    // Turn parameters
    let targetPhrase = "";
    let startTime = 0;
    let turnTimer = null;
    let statsTimer = null;
    const turnDuration = 12.0; // 12 seconds per phrase
    let timeLeft = turnDuration;

    // Database of 24 custom cyberpunk hacking overrides
    const PHRASES = [
        "INITIALIZE DECRYPTION SECTOR ZERO BYPASSING MAIN GATEWAY NOW",
        "EMERGENCY PROTOCOL DETECTED INJECTING NEURAL MALWARE SHIELD",
        "OVERCLOCK COGNITIVE INTERFACE TO MAXIMIZE BANDWIDTH OUTPUT",
        "QUANTUM MATRIX CORE EXCEEDING STABLE TEMPERATURE LEVEL",
        "BYPASS SECURITY FIREWALL INTERCEPTING ENCRYPTED PACKETS",
        "ROUTING NETWORK TRAFFIC THROUGH PROXIES TO EVADE DETECTION",
        "DECRYPTING CORRUPTED ARCHIVE FILES BYPASSING ENCRYPTION",
        "ACCESS GRANTED DEPLOYING DEFENSIVE SHIELD SYSTEMS QUICKLY",
        "SYSTEM MALFUNCTION SHUTDOWN DETECTED OVERRIDE CORE MODULE",
        "NEURAL LINK COHERENCE DROPPING STABILIZE SYSTEM CONNECTION",
        "RUNNING CYBER INTRUSION SIMULATOR GATHERING DATA SIGNALS",
        "REBOOTING GATEWAY FIREWALL DETECTING MALICIOUS CYBER NODES",
        "QUANTUM COMPUTING ALGORITHMS DECODING CIPHER BLOCKS INSTANTLY",
        "INJECTING LOGIC INTRUSION VIRUS SECURING CORRIDOR PROTOCOL",
        "COGNITIVE DECRYPTION ENGINE BYPASSING NEURAL NETWORK NODE",
        "AUTHORIZED BYPASS COMPLETED BOOTING MAIN SIMULATION HUB",
        "MAINFRAME PENETRATION SEQUENCE TRIGGERED PREVENT TRAP SHIFT",
        "HACKING SYSTEM INTERFACE INJECTING SECURITY PATCH SCRIPTS",
        "EXTRACTING COGNITIVE DATABANKS STORING ENCRYPTED PAYLOADS",
        "CORRUPT DATA DETECTED PURGING LOCAL SECTORS IMMEDIATELY",
        "ROUTING PROTOCOL ACCESS CONTROL TERMINAL ACCESS AUTHORIZED",
        "NEURAL BANDWIDTH STABILITY AT OPTIMAL FREQUENCY SPECTRUM",
        "GRID SECURITY SYSTEM ACTIVE BLOCKING COGNITIVE MALWARE",
        "CYBERNETIC COGNITION COMPLETE INITIALIZING OVERRIDE MATRIX"
    ];

    function initGame() {
        gameActive = true;
        currentPlayerIdx = 0;
        currentRound = 1;
        turnTransitioning = false;
        particles.stop();

        // Reset scores
        players.forEach(p => p.score = 0);

        // Sidebar render
        renderScoreboard(players, currentPlayerIdx);
        
        startPlayerTurn();
    }

    function startPlayerTurn() {
        if (!gameActive) return;

        typingActive = false;
        turnTransitioning = false;
        timeLeft = turnDuration;
        
        // Announce turn details
        updateTurnIndicator(players, currentPlayerIdx);
        document.getElementById('round-display').innerText = `ROUND ${currentRound} / ${maxRounds}`;

        const activePlayer = players[currentPlayerIdx];

        // Apply active player styling variables to the terminal container
        const terminal = document.querySelector('.cyber-terminal');
        terminal.setAttribute('style', `--active-terminal-color: ${activePlayer.color}`);

        // Select a random phrase
        targetPhrase = PHRASES[Math.floor(Math.random() * PHRASES.length)];

        // Generate characters grid spans
        const targetBlock = document.getElementById('typing-target');
        targetBlock.innerHTML = '';
        
        for (let i = 0; i < targetPhrase.length; i++) {
            const span = document.createElement('span');
            span.innerText = targetPhrase[i];
            if (i === 0) span.className = 'char-current';
            targetBlock.appendChild(span);
        }

        // Reset inputs and indicators
        const input = document.getElementById('hidden-typing-input');
        input.value = '';
        input.setAttribute('disabled', 'true');

        document.getElementById('wpm-display').innerText = '0';
        document.getElementById('accuracy-display').innerText = '100';

        const timerDisplay = document.getElementById('turn-timer-display');
        timerDisplay.innerText = `TIME: ${timeLeft.toFixed(1)}s`;
        timerDisplay.classList.remove('warning-flash');

        // Set overlay click triggers
        const overlay = document.getElementById('typing-prompt-overlay');
        overlay.style.display = 'flex';
        overlay.setAttribute('style', `--active-terminal-color: ${activePlayer.color}`);
        overlay.innerText = `CLICK TO INITIALIZE SYSTEM OVERRIDE`;
    }

    function startTurnCountdown() {
        const timerDisplay = document.getElementById('turn-timer-display');
        let lastIntegerSecond = Math.ceil(timeLeft);

        turnTimer = setInterval(() => {
            if (!typingActive || !gameActive) {
                clearInterval(turnTimer);
                return;
            }

            timeLeft -= 0.1;
            if (timeLeft < 0) timeLeft = 0;

            if (timerDisplay) {
                timerDisplay.innerText = `TIME: ${timeLeft.toFixed(1)}s`;
                if (timeLeft <= 2.0) {
                    timerDisplay.classList.add('warning-flash');
                    
                    // Countdown ticks every 300ms on low time
                    const currentIntSecond = Math.ceil(timeLeft * 3.3);
                    if (currentIntSecond !== lastIntegerSecond) {
                        sound.playTick();
                        lastIntegerSecond = currentIntSecond;
                    }
                }
            }

            if (timeLeft <= 0) {
                // Timeout failure penalty
                clearInterval(turnTimer);
                endPlayerTurn(true);
            }
        }, 100);
    }

    function startStatsUpdates() {
        statsTimer = setInterval(() => {
            if (!typingActive || !gameActive) {
                clearInterval(statsTimer);
                return;
            }

            updateTypingStats();
        }, 150);
    }

    function updateTypingStats() {
        const inputVal = document.getElementById('hidden-typing-input').value.toUpperCase();
        if (inputVal.length === 0) return;

        const timeElapsed = (performance.now() - startTime) / 1000; // seconds

        // Calculate correct characters
        let correctCount = 0;
        for (let i = 0; i < inputVal.length; i++) {
            if (inputVal[i] === targetPhrase[i]) {
                correctCount++;
            }
        }

        // words = characters / 5
        const wpm = (correctCount / 5) / (timeElapsed / 60);
        const accuracy = (correctCount / inputVal.length) * 100;

        document.getElementById('wpm-display').innerText = Math.round(wpm);
        document.getElementById('accuracy-display').innerText = Math.round(accuracy);
    }

    // Input monitoring keypress checks
    document.getElementById('hidden-typing-input').addEventListener('input', (e) => {
        if (!typingActive) return;

        const inputVal = e.target.value.toUpperCase();
        const spans = document.getElementById('typing-target').querySelectorAll('span');

        sound.playAction();

        // Color letters spans dynamically
        for (let i = 0; i < spans.length; i++) {
            if (i < inputVal.length) {
                if (inputVal[i] === targetPhrase[i]) {
                    spans[i].className = 'char-correct';
                } else {
                    spans[i].className = 'char-incorrect';
                }
            } else if (i === inputVal.length) {
                spans[i].className = 'char-current';
            } else {
                spans[i].className = '';
            }
        }

        // Realtime stats updates
        updateTypingStats();

        // Successful completion check
        if (inputVal.length === targetPhrase.length) {
            // Player typed all letters
            endPlayerTurn(false);
        }
    });

    async function endPlayerTurn(timedOut) {
        typingActive = false;
        turnTransitioning = true;
        
        clearInterval(turnTimer);
        clearInterval(statsTimer);

        const input = document.getElementById('hidden-typing-input');
        input.setAttribute('disabled', 'true');

        const activePlayer = players[currentPlayerIdx];
        const overlay = document.getElementById('typing-prompt-overlay');
        overlay.style.display = 'flex';

        if (timedOut) {
            sound.playFail();
            overlay.setAttribute('style', '--active-terminal-color: var(--neon-red)');
            overlay.innerText = 'OVERRIDE FAILED: SYSTEM TIMEOUT!';
            
            // Timeout score is 0
            renderScoreboard(players, currentPlayerIdx);
        } else {
            // Check final scores
            const timeElapsed = (performance.now() - startTime) / 1000;
            let correctCount = 0;
            const inputVal = input.value.toUpperCase();

            for (let i = 0; i < inputVal.length; i++) {
                if (inputVal[i] === targetPhrase[i]) {
                    correctCount++;
                }
            }

            const wpm = (correctCount / 5) / (timeElapsed / 60);
            const accuracy = (correctCount / targetPhrase.length) * 100;

            const finalWPM = Math.round(wpm);
            const finalAcc = Math.round(accuracy);

            // Penalize mashing (require accuracy > 55% to score)
            let scoreEarned = 0;
            if (finalAcc >= 55) {
                scoreEarned = Math.round(finalWPM * (finalAcc / 100));
            }

            if (scoreEarned > 15) {
                sound.playScore();
            } else {
                sound.playAction();
            }

            // Award points
            players[currentPlayerIdx].score += scoreEarned;
            renderScoreboard(players, currentPlayerIdx);

            overlay.setAttribute('style', `--active-terminal-color: ${activePlayer.color}`);
            overlay.innerHTML = `HACK SUCCESSFUL!<br><span style="font-size:0.95rem; color:#fff;">SPEED: ${finalWPM} WPM | ACCURACY: ${finalAcc}%</span><br><span style="color:${activePlayer.color}">+ ${scoreEarned} POINTS</span>`;
        }

        // Free keyboard focus
        input.blur();

        // Wait 3 seconds to let users read stats
        await new Promise(resolve => setTimeout(resolve, 3000));

        overlay.style.display = 'none';

        // Check turn transition matrix
        if (currentPlayerIdx === playerCount - 1) {
            // All players completed the round
            if (currentRound >= maxRounds) {
                // Game Over! Find Winner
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

                showWinnerModal(winnerIdx, isDraw);
            } else {
                // Go to next round
                currentRound++;
                currentPlayerIdx = 0;
                startPlayerTurn();
            }
        } else {
            // Next player in active round
            currentPlayerIdx++;
            startPlayerTurn();
        }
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
            descEl.innerText = "Speed deadlock. No decrypter crowned.";
            overlay.setAttribute('style', '--winner-color: #8fa0dd');
            svgEl.innerHTML = AVATARS.joystick;
        } else {
            const winner = players[winnerIdx];
            sound.playWin();
            particles.triggerCelebration();

            titleEl.innerText = `${winner.name} Wins!`;
            titleEl.style.color = winner.color;
            titleEl.style.textShadow = `0 0 10px ${winner.color}`;
            descEl.innerText = "Mainframe decrypted. System overrides fully secured.";
            overlay.setAttribute('style', `--winner-color: ${winner.color}`);
            svgEl.innerHTML = AVATARS[winner.avatar];
        }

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
        clearInterval(turnTimer);
        clearInterval(statsTimer);
        window.location.href = 'index.html';
    });

    // Setup the terminal body click zone once to start the typing task and direct keyboard focus
    document.getElementById('terminal-body-click-zone').addEventListener('click', () => {
        if (!gameActive || turnTransitioning) return;

        const input = document.getElementById('hidden-typing-input');
        if (typingActive) {
            input.focus();
            return;
        }

        // Start hacking!
        sound.playSelect();
        
        const overlay = document.getElementById('typing-prompt-overlay');
        if (overlay) {
            overlay.style.display = 'none';
        }

        input.removeAttribute('disabled');
        input.focus();

        startTime = performance.now();
        typingActive = true;

        // Start countdown turn timers
        startTurnCountdown();

        // Start real-time WPM stats trackers
        startStatsUpdates();
    });

    bindLogoHomeClick(sound);
    initGame();
});
