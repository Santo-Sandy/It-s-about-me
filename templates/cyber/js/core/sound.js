/**
 * Web Audio API sound synthesizer and mute toggle controller.
 */
(function (global) {
  const Portfolio = (global.Portfolio = global.Portfolio || {});

  class SoundSynth {
    constructor() {
      this.ctx = null;
      this.muted = localStorage.getItem('sfxMuted') === 'true';
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playBlip(freq = 440, type = 'sine', duration = 0.08, volume = 0.08) {
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(volume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
      } catch (_) {
        // Silent fallback if browser blocks autoplay audio
      }
    }

    playHover() {
      this.playBlip(580, 'sine', 0.05);
    }

    playClick() {
      this.playBlip(880, 'triangle', 0.1);
    }

    playError() {
      this.playBlip(210, 'sawtooth', 0.14, 0.06);
    }

    playLaser() {
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } catch (_) {}
    }

    playVictory() {
      if (this.muted) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        setTimeout(() => this.playBlip(freq, 'triangle', 0.2), idx * 100);
      });
    }

    toggleMute() {
      this.muted = !this.muted;
      localStorage.setItem('sfxMuted', String(this.muted));
      return this.muted;
    }
  }

  const sfx = new SoundSynth();
  Portfolio.sfx = sfx;

  Portfolio.initAudioUI = function initAudioUI() {
    const sfxBtn = document.getElementById('sfxToggle');
    const sfxIcon = document.getElementById('sfxIcon');

    if (sfxBtn && sfxIcon) {
      const syncIcon = (muted) => {
        sfxBtn.classList.toggle('muted', muted);
        sfxIcon.className = muted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
      };
      syncIcon(sfx.muted);
      sfxBtn.addEventListener('click', () => {
        const isMuted = sfx.toggleMute();
        syncIcon(isMuted);
        if (!isMuted) sfx.playClick();
      });
    }

    document.querySelectorAll('a, button, .tilt-card, .pill, .filter-btn').forEach((el) => {
      el.addEventListener('mouseenter', () => sfx.playHover());
    });
  };
})(window);
