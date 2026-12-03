// Retro Vector Avatars Database (Inline SVG paths)
const AVATARS = {
    robot: `<rect x="140" y="140" width="232" height="232" rx="30" fill="none" stroke-width="24" stroke-linecap="round"/><circle cx="210" cy="230" r="24"/><circle cx="302" cy="230" r="24"/><path d="M210 300h92" fill="none" stroke-width="20" stroke-linecap="round"/><line x1="160" y1="140" x2="190" y2="90" stroke-width="20" stroke-linecap="round"/><line x1="352" y1="140" x2="322" y2="90" stroke-width="20" stroke-linecap="round"/><circle cx="190" cy="90" r="12"/><circle cx="322" cy="90" r="12"/>`,
    alien: `<path d="M128 272c0 60 48 112 128 112s128-52 128-112S256 96 256 96s-128 116-128 176z" fill="none" stroke-width="24"/><ellipse cx="200" cy="260" rx="28" ry="40"/><ellipse cx="312" cy="260" rx="28" ry="40"/><path d="M224 340s16 12 32 12 32-12 32-12" fill="none" stroke-width="16" stroke-linecap="round"/>`,
    invader: `<path d="M96 224h64v64H96zm256 0h64v64h-64zm-192 64h192v64H160zm-32-128h64v64h-64zm192 0h64v64h-64zm-128 64h64v64h-64zM96 352h32v48H96zm288 0h32v48h-32zm-192 0h128v32H192z" fill="none" stroke-width="20"/>`,
    skull: `<path d="M160 224c0-53 43-96 96-96s96 43 96 96v80H160v-80z" fill="none" stroke-width="24"/><path d="M192 384h128v-48H192v48z" fill="none" stroke-width="20"/><circle cx="210" cy="220" r="20"/><circle cx="302" cy="220" r="20"/><path d="M256 260l-12 24h24z" fill="none" stroke-width="12"/>`,
    joystick: `<path d="M192 416h128M256 416V224" fill="none" stroke-width="28" stroke-linecap="round"/><circle cx="256" cy="140" r="50" fill="none" stroke-width="24"/><rect x="128" y="384" width="256" height="48" rx="10" fill="none" stroke-width="20"/>`,
    ninja: `<circle cx="256" cy="256" r="140" fill="none" stroke-width="24"/><path d="M160 210c40-10 152-10 192 0" fill="none" stroke-width="16" stroke-linecap="round"/><ellipse cx="210" cy="210" rx="16" ry="10"/><ellipse cx="302" cy="210" rx="16" ry="10"/><path d="M124 256h264" fill="none" stroke-width="24" stroke-linecap="round"/>`,
    crown: `<path d="M96 384h320L384 192l-64 64-64-128-64 128-64-64L96 384z" fill="none" stroke-width="24" stroke-linejoin="round"/><circle cx="96" cy="170" r="14"/><circle cx="256" cy="100" r="14"/><circle cx="416" cy="170" r="14"/>`,
    wizard: `<path d="M256 64L128 320h256L256 64z" fill="none" stroke-width="24" stroke-linejoin="round"/><ellipse cx="256" cy="340" rx="160" ry="24" fill="none" stroke-width="20"/><circle cx="256" cy="180" r="12"/><circle cx="210" cy="240" r="8"/><circle cx="302" cy="240" r="8"/>`
};

// Web Audio API Retro Sound Effects Engine
class AudioSynthesizer {
    constructor() {
        this.ctx = null;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playSelect() {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.1);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
    }

    playAction() {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(330, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
    }

    playDice() {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const duration = 0.55;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(90, now);
        for (let i = 0; i < 7; i++) {
            osc.frequency.setValueAtTime(90 + Math.random() * 260, now + (i * (duration / 7)));
        }
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
    }

    playScore() {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const notes = [293.66, 369.99, 440.00, 587.33];
        notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.06);
            gain.gain.setValueAtTime(0.06, now + i * 0.06);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.16);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.06);
            osc.stop(now + i * 0.06 + 0.16);
        });
    }

    playWin() {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, now + i * 0.07);
            gain.gain.setValueAtTime(0.05, now + i * 0.07);
            const sustain = (i === notes.length - 1) ? 0.65 : 0.18;
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + sustain);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.07);
            osc.stop(now + i * 0.07 + sustain);
        });
    }

    playFail() {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(70, now + 0.65);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.65);
    }

    playTick() {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.04);
    }
}

// Canvas Particles Engine for victory celebrations
class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animationFrame = null;
        this.colors = ['#ff2a5f', '#05d9e8', '#39ff14', '#f5ee30', '#b026ff', '#ff5f1f', '#ff007f', '#00ffff'];

        window.addEventListener('resize', () => this.resize());
        this.resize();
    }

    resize() {
        if (this.canvas) {
            this.canvas.width = this.canvas.parentElement.clientWidth;
            this.canvas.height = this.canvas.parentElement.clientHeight;
        }
    }

    triggerCelebration() {
        if (!this.canvas) return;
        this.particles = [];
        this.resize();
        
        const startX = this.canvas.width / 2;
        const startY = this.canvas.height / 2;

        for (let i = 0; i < 120; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = 3 + Math.random() * 8;
            this.particles.push({
                x: startX,
                y: startY,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity - 2,
                size: 4 + Math.random() * 6,
                color: this.colors[Math.floor(Math.random() * this.colors.length)],
                alpha: 1,
                decay: 0.008 + Math.random() * 0.012,
                gravity: 0.12
            });
        }

        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
        this.animate();
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
                continue;
            }

            this.ctx.save();
            this.ctx.globalAlpha = p.alpha;
            this.ctx.fillStyle = p.color;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = p.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        }

        if (this.particles.length > 0) {
            this.animationFrame = requestAnimationFrame(() => this.animate());
        }
    }

    stop() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
        if (this.canvas) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// Uniform rendering of the sidebar scoreboard
function renderScoreboard(players, currentPlayerIdx) {
    const listContainer = document.getElementById('game-panel-list');
    if (!listContainer) return;
    listContainer.innerHTML = '';

    players.forEach((p, idx) => {
        const card = document.createElement('div');
        card.className = `player-panel-card ${idx === currentPlayerIdx ? 'active' : ''}`;
        card.setAttribute('style', `--player-color: ${p.color}`);
        card.id = `panel-card-${idx}`;

        card.innerHTML = `
            <svg class="panel-card-avatar" viewBox="0 0 512 512">${AVATARS[p.avatar]}</svg>
            <div class="panel-card-info">
                <span class="panel-card-name">${p.name}</span>
                <span class="panel-card-score" id="score-val-${idx}">Score: ${p.score}</span>
            </div>
            <div class="panel-card-indicator"></div>
        `;
        listContainer.appendChild(card);
    });
}

function updateTurnIndicator(players, currentPlayerIdx) {
    const player = players[currentPlayerIdx];
    const announcer = document.getElementById('active-turn-announcer');
    if (announcer) {
        announcer.innerHTML = `System Active: <span id="current-player-name" style="--active-player-color: ${player.color}">${player.name}</span>'s Turn`;
    }
    
    players.forEach((p, idx) => {
        const card = document.getElementById(`panel-card-${idx}`);
        if (card) {
            if (idx === currentPlayerIdx) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        }
    });
}

// Redirect helpers
function bindLogoHomeClick(sound) {
    const logo = document.querySelector('.logo-text');
    if (logo) {
        logo.addEventListener('click', () => {
            sound.playSelect();
            window.location.href = 'index.html';
        });
    }
}
