// State management & Configuration
const CONFIG = {
  storageKey: 'chronotimer_utility_settings',
  modes: ['stopwatch', 'timer', 'pomodoro']
};

let currentTab = 'stopwatch';
let isMuted = false;
let audioCtx = null;
let alarmInterval = null;

// Global settings state
let settings = {
  isMuted: false,
  timerDuration: 600000, // 10 minutes default (in ms)
  pomoDurations: {
    work: 25,   // minutes
    short: 5,   // minutes
    long: 15    // minutes
  }
};

// ----------------------------------------------------
// Web Audio Synthesizer
// ----------------------------------------------------
function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(frequency, duration, type = 'sine', volume = 0.08) {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    // Smooth envelope decay
    gainNode.gain.setValueAtTime(volume, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (err) {
    console.warn('Audio feedback failed or was blocked by browser autoplay policy:', err);
  }
}

// Synthesized alert sounds
const audioAlerts = {
  click: () => playTone(800, 0.06, 'sine', 0.05),
  back: () => playTone(500, 0.06, 'sine', 0.05),
  lap: () => playTone(1200, 0.12, 'triangle', 0.08),
  tick: () => playTone(1600, 0.015, 'sine', 0.02),
  alertTimer: () => {
    let playCount = 0;
    if (alarmInterval) clearInterval(alarmInterval);
    alarmInterval = setInterval(() => {
      // Synthesize double beep
      playTone(880, 0.18, 'square', 0.12);
      setTimeout(() => playTone(880, 0.18, 'square', 0.12), 220);
      playCount++;
      if (playCount >= 4) {
        clearInterval(alarmInterval);
        alarmInterval = null;
      }
    }, 850);
  },
  alertPomo: (isWork) => {
    if (alarmInterval) clearInterval(alarmInterval);
    let playCount = 0;
    // Work alert (rising scale), Break alert (descending scale)
    const tones = isWork ? [523.25, 659.25, 783.99, 1046.50] : [1046.50, 783.99, 659.25, 523.25];
    alarmInterval = setInterval(() => {
      tones.forEach((t, i) => {
        setTimeout(() => playTone(t, 0.12, 'sine', 0.08), i * 150);
      });
      playCount++;
      if (playCount >= 2) {
        clearInterval(alarmInterval);
        alarmInterval = null;
      }
    }, 1200);
  }
};

// ----------------------------------------------------
// Utility: Formatting Times
// ----------------------------------------------------
function padZero(num, digits = 2) {
  return String(num).padStart(digits, '0');
}

function formatMs(totalMs) {
  const hours = Math.floor(totalMs / 3600000);
  const minutes = Math.floor((totalMs % 3600000) / 60000);
  const seconds = Math.floor((totalMs % 60000) / 1000);
  const ms = Math.floor((totalMs % 1000) / 10);
  return {
    h: padZero(hours),
    m: padZero(minutes),
    s: padZero(seconds),
    ms: padZero(ms)
  };
}

// ----------------------------------------------------
// Local Storage Persistence
// ----------------------------------------------------
function loadSettings() {
  try {
    const saved = localStorage.getItem(CONFIG.storageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      settings = { ...settings, ...parsed };
      isMuted = settings.isMuted;
    }
  } catch (err) {
    console.warn('Failed to load settings from local storage:', err);
  }
}

function saveSettings() {
  try {
    settings.isMuted = isMuted;
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(settings));
  } catch (err) {
    console.warn('Failed to save settings to local storage:', err);
  }
}

// ----------------------------------------------------
// UI Logic: Tabs and Modals
// ----------------------------------------------------
const DOM = {
  // Tabs
  tabStopwatch: document.getElementById('tab-stopwatch'),
  tabTimer: document.getElementById('tab-timer'),
  tabPomodoro: document.getElementById('tab-pomodoro'),
  panels: document.querySelectorAll('.tab-panel'),
  
  // Header Settings
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  soundOnIcon: document.querySelector('.sound-on-icon'),
  soundOffIcon: document.querySelector('.sound-off-icon'),
  shortcutsBtn: document.getElementById('shortcutsBtn'),
  shortcutsModal: document.getElementById('shortcutsModal'),
  closeModalBtn: document.getElementById('closeModalBtn'),

  // Stopwatch Components
  swDisplay: document.getElementById('swDisplay'),
  swStartPauseBtn: document.getElementById('swStartPauseBtn'),
  swLapBtn: document.getElementById('swLapBtn'),
  swResetBtn: document.getElementById('swResetBtn'),
  lapsTableBody: document.getElementById('lapsTableBody'),
  exportLapsBtn: document.getElementById('exportLapsBtn'),

  // Timer Components
  timerDisplay: document.getElementById('timerDisplay'),
  timerSetup: document.getElementById('timerSetup'),
  timerProgressCircle: document.getElementById('timerProgressCircle'),
  timerHours: document.getElementById('timerHours'),
  timerMinutes: document.getElementById('timerMinutes'),
  timerSeconds: document.getElementById('timerSeconds'),
  presetBtns: document.querySelectorAll('.preset-btn'),
  timerStartPauseBtn: document.getElementById('timerStartPauseBtn'),
  timerResetBtn: document.getElementById('timerResetBtn'),

  // Pomodoro Components
  pomoDisplay: document.getElementById('pomoDisplay'),
  pomoStatusBadge: document.getElementById('pomoStatusBadge'),
  pomoCycleDots: document.getElementById('pomoCycleDots'),
  pomoProgressCircle: document.getElementById('pomoProgressCircle'),
  pomoWorkDuration: document.getElementById('pomoWorkDuration'),
  pomoShortDuration: document.getElementById('pomoShortDuration'),
  pomoLongDuration: document.getElementById('pomoLongDuration'),
  pomoStartPauseBtn: document.getElementById('pomoStartPauseBtn'),
  pomoSkipBtn: document.getElementById('pomoSkipBtn'),
  pomoResetBtn: document.getElementById('pomoResetBtn')
};

function initTabNavigation() {
  const tabButtons = [DOM.tabStopwatch, DOM.tabTimer, DOM.tabPomodoro];
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-tab');
      switchTab(mode);
    });
  });
}

function switchTab(mode) {
  if (currentTab === mode) return;
  audioAlerts.click();
  currentTab = mode;

  // Update nav UI
  [DOM.tabStopwatch, DOM.tabTimer, DOM.tabPomodoro].forEach(btn => {
    if (btn.getAttribute('data-tab') === mode) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // Toggle visible panel
  DOM.panels.forEach(panel => {
    if (panel.getAttribute('id') === `${mode}Panel`) {
      panel.classList.add('active');
    } else {
      panel.classList.remove('active');
    }
  });
}

function initSoundToggle() {
  updateSoundUI();
  DOM.soundToggleBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    saveSettings();
    updateSoundUI();
    if (!isMuted) {
      audioAlerts.click();
    }
  });
}

function updateSoundUI() {
  if (isMuted) {
    DOM.soundOnIcon.classList.add('hidden');
    DOM.soundOffIcon.classList.remove('hidden');
  } else {
    DOM.soundOnIcon.classList.remove('hidden');
    DOM.soundOffIcon.classList.add('hidden');
  }
}

function initShortcutsModal() {
  DOM.shortcutsBtn.addEventListener('click', () => {
    audioAlerts.click();
    DOM.shortcutsModal.classList.remove('hidden');
  });

  const closeModal = () => {
    audioAlerts.back();
    DOM.shortcutsModal.classList.add('hidden');
  };

  DOM.closeModalBtn.addEventListener('click', closeModal);
  DOM.shortcutsModal.addEventListener('click', (e) => {
    if (e.target === DOM.shortcutsModal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !DOM.shortcutsModal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

// ----------------------------------------------------
// Stopwatch Controller
// ----------------------------------------------------
const Stopwatch = {
  running: false,
  elapsedTime: 0, // ms
  startTime: 0,
  animationFrameId: null,
  laps: [], // array of { lapNumber, splitTimeMs, lapDurationMs }

  init() {
    DOM.swStartPauseBtn.addEventListener('click', () => this.toggle());
    DOM.swLapBtn.addEventListener('click', () => this.recordLap());
    DOM.swResetBtn.addEventListener('click', () => this.reset());
    DOM.exportLapsBtn.addEventListener('click', () => this.exportCSV());
    this.updateDisplayUI();
  },

  toggle() {
    audioAlerts.click();
    if (this.running) {
      this.pause();
    } else {
      this.start();
    }
  },

  start() {
    this.running = true;
    this.startTime = performance.now() - this.elapsedTime;
    DOM.swStartPauseBtn.querySelector('.btn-text').textContent = 'Pause';
    DOM.swStartPauseBtn.className = 'btn btn-secondary';
    DOM.swLapBtn.disabled = false;
    DOM.swResetBtn.disabled = false;
    
    const tick = () => {
      if (!this.running) return;
      this.elapsedTime = performance.now() - this.startTime;
      this.updateDisplayUI();
      this.animationFrameId = requestAnimationFrame(tick);
    };
    this.animationFrameId = requestAnimationFrame(tick);
  },

  pause() {
    this.running = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    DOM.swStartPauseBtn.querySelector('.btn-text').textContent = 'Resume';
    DOM.swStartPauseBtn.className = 'btn btn-primary btn-start';
  },

  reset() {
    audioAlerts.back();
    this.running = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    this.elapsedTime = 0;
    this.laps = [];
    DOM.swStartPauseBtn.querySelector('.btn-text').textContent = 'Start';
    DOM.swStartPauseBtn.className = 'btn btn-primary btn-start';
    DOM.swLapBtn.disabled = true;
    DOM.swResetBtn.disabled = true;
    DOM.exportLapsBtn.classList.add('hidden');
    this.updateDisplayUI();
    this.renderLapsTable();
  },

  recordLap() {
    audioAlerts.lap();
    const splitTime = this.elapsedTime;
    const previousLapsSum = this.laps.reduce((acc, l) => acc + l.lapDurationMs, 0);
    const lapDuration = splitTime - previousLapsSum;
    const lapNumber = this.laps.length + 1;

    this.laps.push({
      lapNumber,
      splitTimeMs: splitTime,
      lapDurationMs: lapDuration
    });

    if (this.laps.length > 0) {
      DOM.exportLapsBtn.classList.remove('hidden');
    }

    this.renderLapsTable();
  },

  formatLapTime(ms) {
    const t = formatMs(ms);
    return `${t.h}:${t.m}:${t.s}.${t.ms}`;
  },

  updateDisplayUI() {
    const t = formatMs(this.elapsedTime);
    DOM.swDisplay.innerHTML = `${t.h}:${t.m}:${t.s}<span class="ms-digits">.${t.ms}</span>`;
  },

  renderLapsTable() {
    if (this.laps.length === 0) {
      DOM.lapsTableBody.innerHTML = `
        <tr class="no-laps-row">
          <td colspan="4">No laps recorded yet. Click 'Lap' when running.</td>
        </tr>
      `;
      return;
    }

    // Identify fastest and slowest laps (requires at least 2 laps to highlight comparison)
    let minIdx = -1;
    let maxIdx = -1;
    if (this.laps.length >= 2) {
      let minVal = Infinity;
      let maxVal = -Infinity;
      this.laps.forEach((lap, idx) => {
        if (lap.lapDurationMs < minVal) {
          minVal = lap.lapDurationMs;
          minIdx = idx;
        }
        if (lap.lapDurationMs > maxVal) {
          maxVal = lap.lapDurationMs;
          maxIdx = idx;
        }
      });
    }

    // Compile rows in reverse order to see recent laps at the top
    const rows = [...this.laps].reverse().map((lap, index) => {
      // Find actual index in original array
      const originalIndex = this.laps.length - 1 - index;
      let rowClass = '';
      let relativeLabel = '';

      if (originalIndex === minIdx) {
        rowClass = 'lap-row-fastest';
        relativeLabel = 'Fastest';
      } else if (originalIndex === maxIdx) {
        rowClass = 'lap-row-slowest';
        relativeLabel = 'Slowest';
      } else if (originalIndex > 0) {
        // Compare with previous lap duration
        const diff = lap.lapDurationMs - this.laps[originalIndex - 1].lapDurationMs;
        const diffT = formatMs(Math.abs(diff));
        const sign = diff >= 0 ? '+' : '-';
        relativeLabel = `${sign}${diffT.s}.${diffT.ms}s`;
      } else {
        relativeLabel = '-';
      }

      return `
        <tr class="${rowClass}">
          <td>#${lap.lapNumber}</td>
          <td>${this.formatLapTime(lap.lapDurationMs)}</td>
          <td>${this.formatLapTime(lap.splitTimeMs)}</td>
          <td style="font-size: 0.8rem; font-weight: 600; opacity: 0.85;">${relativeLabel}</td>
        </tr>
      `;
    }).join('');

    DOM.lapsTableBody.innerHTML = rows;
  },

  exportCSV() {
    if (this.laps.length === 0) return;
    audioAlerts.click();
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Lap Number,Lap Time,Split Time\r\n';

    this.laps.forEach(lap => {
      csvContent += `${lap.lapNumber},${this.formatLapTime(lap.lapDurationMs)},${this.formatLapTime(lap.splitTimeMs)}\r\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', encodedUri);
    downloadAnchor.setAttribute('download', `chronotimer_laps_${Date.now()}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    document.body.removeChild(downloadAnchor);
  }
};

// ----------------------------------------------------
// Timer (Countdown) Controller
// ----------------------------------------------------
const Timer = {
  running: false,
  duration: 600000, // default 10 minutes in ms
  remainingTime: 600000,
  startTime: 0,
  animationFrameId: null,

  init() {
    DOM.timerStartPauseBtn.addEventListener('click', () => this.toggle());
    DOM.timerResetBtn.addEventListener('click', () => this.reset());

    // Custom pickers focus listeners
    [DOM.timerHours, DOM.timerMinutes, DOM.timerSeconds].forEach(input => {
      input.addEventListener('change', () => this.updateDurationFromPickers());
      input.addEventListener('input', () => {
        // Enforce valid ranges
        let val = parseInt(input.value) || 0;
        if (val < 0) input.value = 0;
        const max = parseInt(input.getAttribute('max'));
        if (val > max) input.value = max;
      });
    });

    // Preset buttons configuration
    DOM.presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const seconds = parseInt(btn.getAttribute('data-seconds'));
        audioAlerts.click();
        this.setDuration(seconds * 1000);
      });
    });

    this.setDuration(settings.timerDuration);
    this.updateProgressRing(1);
  },

  setDuration(ms) {
    this.pause();
    this.duration = ms;
    this.remainingTime = ms;
    settings.timerDuration = ms;
    saveSettings();
    
    // Update pickers numbers
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    
    DOM.timerHours.value = hours;
    DOM.timerMinutes.value = minutes;
    DOM.timerSeconds.value = seconds;

    this.updateDisplayUI();
    this.updateProgressRing(1);
    DOM.timerResetBtn.disabled = true;
  },

  updateDurationFromPickers() {
    const hours = parseInt(DOM.timerHours.value) || 0;
    const minutes = parseInt(DOM.timerMinutes.value) || 0;
    const seconds = parseInt(DOM.timerSeconds.value) || 0;
    const totalMs = (hours * 3600 + minutes * 60 + seconds) * 1000;
    
    if (totalMs > 0) {
      this.duration = totalMs;
      this.remainingTime = totalMs;
      settings.timerDuration = totalMs;
      saveSettings();
      this.updateDisplayUI();
      this.updateProgressRing(1);
    }
  },

  toggle() {
    audioAlerts.click();
    if (this.running) {
      this.pause();
    } else {
      this.start();
    }
  },

  start() {
    if (this.remainingTime <= 0) return;
    this.running = true;
    this.startTime = performance.now() - (this.duration - this.remainingTime);
    
    DOM.timerStartPauseBtn.querySelector('.btn-text').textContent = 'Pause';
    DOM.timerStartPauseBtn.className = 'btn btn-secondary';
    DOM.timerResetBtn.disabled = false;
    DOM.timerSetup.classList.add('hidden'); // Hide setup while running

    let lastTickSecond = -1;

    const tick = () => {
      if (!this.running) return;
      const elapsed = performance.now() - this.startTime;
      this.remainingTime = Math.max(0, this.duration - elapsed);

      this.updateDisplayUI();

      // Trigger soft clicking sound effect every second transition
      const currentSecond = Math.floor(this.remainingTime / 1000);
      if (currentSecond !== lastTickSecond && currentSecond > 0) {
        audioAlerts.tick();
        lastTickSecond = currentSecond;
      }

      const ratio = this.remainingTime / this.duration;
      this.updateProgressRing(ratio);

      if (this.remainingTime <= 0) {
        this.complete();
      } else {
        this.animationFrameId = requestAnimationFrame(tick);
      }
    };
    this.animationFrameId = requestAnimationFrame(tick);
  },

  pause() {
    this.running = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    DOM.timerStartPauseBtn.querySelector('.btn-text').textContent = 'Resume';
    DOM.timerStartPauseBtn.className = 'btn btn-primary btn-start';
    DOM.timerSetup.classList.remove('hidden'); // Show inputs when paused
  },

  reset() {
    audioAlerts.back();
    this.pause();
    this.remainingTime = this.duration;
    this.updateDisplayUI();
    this.updateProgressRing(1);
    DOM.timerStartPauseBtn.querySelector('.btn-text').textContent = 'Start';
    DOM.timerStartPauseBtn.className = 'btn btn-primary btn-start';
    DOM.timerResetBtn.disabled = true;
    DOM.timerSetup.classList.remove('hidden');
  },

  complete() {
    this.running = false;
    this.remainingTime = 0;
    this.updateDisplayUI();
    this.updateProgressRing(0);
    audioAlerts.alertTimer();
    
    DOM.timerStartPauseBtn.querySelector('.btn-text').textContent = 'Start';
    DOM.timerStartPauseBtn.className = 'btn btn-primary btn-start';
    DOM.timerSetup.classList.remove('hidden');
  },

  updateDisplayUI() {
    const t = formatMs(this.remainingTime);
    // Standard HH:MM:SS countdown format
    DOM.timerDisplay.textContent = `${t.h}:${t.m}:${t.s}`;
  },

  updateProgressRing(ratio) {
    const radius = 100;
    const circumference = 2 * Math.PI * radius; // ~628.3
    const offset = circumference - (ratio * circumference);
    DOM.timerProgressCircle.style.strokeDashoffset = offset;
  }
};

// ----------------------------------------------------
// Pomodoro Focus Controller
// ----------------------------------------------------
const Pomodoro = {
  running: false,
  state: 'work', // 'work', 'short', 'long'
  cycle: 1,      // 1 to 4 sessions
  remainingTime: 0,
  duration: 0,
  startTime: 0,
  animationFrameId: null,

  init() {
    DOM.pomoStartPauseBtn.addEventListener('click', () => this.toggle());
    DOM.pomoResetBtn.addEventListener('click', () => this.reset());
    DOM.pomoSkipBtn.addEventListener('click', () => this.skip());

    // Custom configuration changes listeners
    [DOM.pomoWorkDuration, DOM.pomoShortDuration, DOM.pomoLongDuration].forEach(input => {
      input.addEventListener('change', () => {
        // Validation boundary
        let val = parseInt(input.value) || 1;
        if (val < 1) val = 1;
        if (val > 60) val = 60;
        input.value = val;

        settings.pomoDurations.work = parseInt(DOM.pomoWorkDuration.value) || 25;
        settings.pomoDurations.short = parseInt(DOM.pomoShortDuration.value) || 5;
        settings.pomoDurations.long = parseInt(DOM.pomoLongDuration.value) || 15;
        saveSettings();

        if (!this.running && this.remainingTime === this.duration) {
          this.applyState(this.state, false);
        }
      });
    });

    // Populate initial inputs
    DOM.pomoWorkDuration.value = settings.pomoDurations.work;
    DOM.pomoShortDuration.value = settings.pomoDurations.short;
    DOM.pomoLongDuration.value = settings.pomoDurations.long;

    this.applyState('work', false);
  },

  applyState(newState, autoStart = false) {
    this.state = newState;
    let mins = 25;
    
    if (this.state === 'work') {
      mins = settings.pomoDurations.work;
      DOM.pomoStatusBadge.textContent = `Focus Session #${this.cycle}`;
      DOM.pomoStatusBadge.className = 'status-badge pomo-work';
      DOM.pomoStartPauseBtn.querySelector('.btn-text').textContent = autoStart ? 'Pause' : 'Start Focus';
      DOM.pomoProgressCircle.className.baseVal = 'progress-ring-fill pomo-fill';
    } else if (this.state === 'short') {
      mins = settings.pomoDurations.short;
      DOM.pomoStatusBadge.textContent = 'Short Break';
      DOM.pomoStatusBadge.className = 'status-badge pomo-break';
      DOM.pomoStartPauseBtn.querySelector('.btn-text').textContent = autoStart ? 'Pause' : 'Take a Break';
      DOM.pomoProgressCircle.className.baseVal = 'progress-ring-fill';
    } else if (this.state === 'long') {
      mins = settings.pomoDurations.long;
      DOM.pomoStatusBadge.textContent = 'Long Break';
      DOM.pomoStatusBadge.className = 'status-badge pomo-break';
      DOM.pomoStartPauseBtn.querySelector('.btn-text').textContent = autoStart ? 'Pause' : 'Take Long Break';
      DOM.pomoProgressCircle.className.baseVal = 'progress-ring-fill';
    }

    this.duration = mins * 60000;
    this.remainingTime = this.duration;
    this.updateDisplayUI();
    this.updateProgressRing(1);
    this.updateCycleDots();

    if (autoStart) {
      this.start();
    } else {
      this.pause();
    }
  },

  toggle() {
    audioAlerts.click();
    if (this.running) {
      this.pause();
    } else {
      this.start();
    }
  },

  start() {
    this.running = true;
    this.startTime = performance.now() - (this.duration - this.remainingTime);
    DOM.pomoStartPauseBtn.querySelector('.btn-text').textContent = 'Pause';
    DOM.pomoStartPauseBtn.className = 'btn btn-secondary';
    DOM.pomoResetBtn.disabled = false;

    let lastTickSecond = -1;

    const tick = () => {
      if (!this.running) return;
      const elapsed = performance.now() - this.startTime;
      this.remainingTime = Math.max(0, this.duration - elapsed);

      this.updateDisplayUI();

      // Trigger soft clicking sound effect every second transition
      const currentSecond = Math.floor(this.remainingTime / 1000);
      if (currentSecond !== lastTickSecond && currentSecond > 0) {
        audioAlerts.tick();
        lastTickSecond = currentSecond;
      }

      const ratio = this.remainingTime / this.duration;
      this.updateProgressRing(ratio);

      if (this.remainingTime <= 0) {
        this.nextState();
      } else {
        this.animationFrameId = requestAnimationFrame(tick);
      }
    };
    this.animationFrameId = requestAnimationFrame(tick);
  },

  pause() {
    this.running = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    const startLabels = {
      work: 'Start Focus',
      short: 'Take a Break',
      long: 'Take Long Break'
    };
    DOM.pomoStartPauseBtn.querySelector('.btn-text').textContent = startLabels[this.state];
    DOM.pomoStartPauseBtn.className = 'btn btn-primary btn-start';
  },

  reset() {
    audioAlerts.back();
    this.pause();
    this.cycle = 1;
    this.applyState('work', false);
    DOM.pomoResetBtn.disabled = true;
  },

  skip() {
    audioAlerts.click();
    this.pause();
    if (this.state === 'work') {
      // Complete current work cycle
      if (this.cycle < 4) {
        this.applyState('short', false);
      } else {
        this.applyState('long', false);
      }
    } else {
      // Finished break, go to next work cycle
      if (this.state === 'long') {
        this.cycle = 1;
      } else {
        this.cycle++;
      }
      this.applyState('work', false);
    }
  },

  nextState() {
    this.running = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }

    if (this.state === 'work') {
      audioAlerts.alertPomo(false); // Play break alert sound
      if (this.cycle < 4) {
        this.applyState('short', true);
      } else {
        this.applyState('long', true);
      }
    } else {
      audioAlerts.alertPomo(true); // Play work alert sound
      if (this.state === 'long') {
        this.cycle = 1;
      } else {
        this.cycle++;
      }
      this.applyState('work', true);
    }
  },

  updateDisplayUI() {
    const totalSeconds = Math.ceil(this.remainingTime / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    DOM.pomoDisplay.textContent = `${padZero(minutes)}:${padZero(seconds)}`;
  },

  updateProgressRing(ratio) {
    const radius = 100;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (ratio * circumference);
    DOM.pomoProgressCircle.style.strokeDashoffset = offset;
  },

  updateCycleDots() {
    const dots = DOM.pomoCycleDots.children;
    for (let i = 0; i < 4; i++) {
      dots[i].className = 'cycle-dot';
      
      if (i + 1 < this.cycle) {
        dots[i].classList.add('completed');
      } else if (i + 1 === this.cycle && this.state === 'work') {
        dots[i].classList.add('active');
      }
    }
  }
};

// ----------------------------------------------------
// Keyboard Shortcuts Manager
// ----------------------------------------------------
function initKeyboardShortcuts() {
  window.addEventListener('keydown', (e) => {
    // Avoid triggering shortcuts when user is filling out numeric inputs
    if (e.target.tagName === 'INPUT') return;

    const key = e.key.toLowerCase();
    
    if (key === ' ') {
      e.preventDefault(); // Prevent page scroll
      if (currentTab === 'stopwatch') {
        Stopwatch.toggle();
      } else if (currentTab === 'timer') {
        Timer.toggle();
      } else if (currentTab === 'pomodoro') {
        Pomodoro.toggle();
      }
    } else if (key === 'l') {
      if (currentTab === 'stopwatch') {
        e.preventDefault();
        if (Stopwatch.running) {
          Stopwatch.recordLap();
        }
      }
    } else if (key === 'r') {
      e.preventDefault();
      if (currentTab === 'stopwatch') {
        Stopwatch.reset();
      } else if (currentTab === 'timer') {
        Timer.reset();
      } else if (currentTab === 'pomodoro') {
        Pomodoro.reset();
      }
    } else if (key === 't') {
      e.preventDefault();
      // Cycle tabs
      const currentIndex = CONFIG.modes.indexOf(currentTab);
      const nextIndex = (currentIndex + 1) % CONFIG.modes.length;
      switchTab(CONFIG.modes[nextIndex]);
    }
  });
}

// ----------------------------------------------------
// Global Initialization
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  initTabNavigation();
  initSoundToggle();
  initShortcutsModal();

  Stopwatch.init();
  Timer.init();
  Pomodoro.init();
  
  initKeyboardShortcuts();
});