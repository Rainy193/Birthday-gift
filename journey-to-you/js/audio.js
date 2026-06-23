// ========================================
// TASYA JOURNEY — Audio Manager
// BGM playback, crossfade, mute toggle
// ========================================

const AudioManager = {
  bgmOpening: null,
  bgmFinal: null,
  currentBGM: null,
  isMuted: false,
  isUnlocked: false,
  isSuspendedByVideo: false,
  muteBtn: null,
  volume: 0.4,
  crossfadeDuration: 2000, // ms

  init() {
    const version = '2.0.0';
    this.bgmOpening = new Audio(`assets/audio/bgm-opening.mp3?v=${version}`);
    this.bgmFinal = new Audio(`assets/audio/bgm-final.mp3?v=${version}`);

    this.bgmOpening.loop = true;
    this.bgmFinal.loop = true;
    this.bgmOpening.volume = 0;
    this.bgmFinal.volume = 0;
    this.bgmOpening.preload = 'auto';
    this.bgmFinal.preload = 'auto';

    // Mute toggle button
    this.muteBtn = document.getElementById('mute-toggle');
    if (this.muteBtn) {
      this.muteBtn.addEventListener('click', () => this.toggleMute());
    }

    // Handle audio errors gracefully
    this.bgmOpening.addEventListener('error', () => {
      console.warn('BGM Opening failed to load — audio file missing or unsupported');
    });
    this.bgmFinal.addEventListener('error', () => {
      console.warn('BGM Final failed to load — audio file missing or unsupported');
    });
  },

  // Must be called from a user gesture (click)
  async unlockAndPlayOpening() {
    if (this.isUnlocked) return;
    this.isUnlocked = true;

    try {
      this.bgmOpening.volume = 0;
      await this.bgmOpening.play();
      this.currentBGM = this.bgmOpening;
      this.fadeIn(this.bgmOpening, this.volume, 1500);
      
      // Show mute button
      if (this.muteBtn) {
        this.muteBtn.classList.add('visible');
      }
    } catch (e) {
      console.warn('Audio play failed:', e);
    }
  },

  // Try to play BGM opening as early as possible (autoplay or first gesture)
  autoPlayOpening() {
    const playAttempt = async () => {
      if (this.isUnlocked) return;
      
      this.isUnlocked = true;
      try {
        this.bgmOpening.volume = 0;
        await this.bgmOpening.play();
        this.currentBGM = this.bgmOpening;
        this.fadeIn(this.bgmOpening, this.volume, 1500);
        
        if (this.muteBtn) {
          this.muteBtn.classList.add('visible');
        }
        
        // Clean up listeners
        document.removeEventListener('click', playAttempt);
        document.removeEventListener('touchstart', playAttempt);
      } catch (e) {
        this.isUnlocked = false; // Reset to allow retry on next click
        console.warn('Autoplay blocked, waiting for user gesture:', e);
      }
    };

    // 1. Try playing immediately
    playAttempt();

    // 2. Add fallback one-time listeners
    document.addEventListener('click', playAttempt);
    document.addEventListener('touchstart', playAttempt);
  },

  // Crossfade from opening to final BGM
  async crossfadeToFinal() {
    if (!this.isUnlocked) return;

    try {
      this.bgmFinal.volume = 0;
      await this.bgmFinal.play();

      // Fade out opening
      this.fadeOut(this.bgmOpening, this.crossfadeDuration).then(() => {
        this.bgmOpening.pause();
        this.bgmOpening.currentTime = 0;
      });

      // Fade in final
      this.fadeIn(this.bgmFinal, this.isMuted ? 0 : this.volume, this.crossfadeDuration);
      this.currentBGM = this.bgmFinal;
    } catch (e) {
      console.warn('Crossfade failed:', e);
    }
  },

  fadeIn(audio, targetVolume, duration = 1500) {
    return new Promise(resolve => {
      const startVolume = audio.volume;
      const startTime = performance.now();
      
      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-in-out curve
        const eased = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        
        audio.volume = startVolume + (targetVolume - startVolume) * eased;
        
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          resolve();
        }
      };
      
      requestAnimationFrame(step);
    });
  },

  fadeOut(audio, duration = 1500) {
    return new Promise(resolve => {
      const startVolume = audio.volume;
      const startTime = performance.now();
      
      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        
        audio.volume = startVolume * (1 - eased);
        
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          resolve();
        }
      };
      
      requestAnimationFrame(step);
    });
  },

  toggleMute() {
    this.isMuted = !this.isMuted;

    if (this.currentBGM && !this.isSuspendedByVideo) {
      if (this.isMuted) {
        this.fadeOut(this.currentBGM, 300);
      } else {
        this.fadeIn(this.currentBGM, this.volume, 300);
      }
    }

    // Update button icon
    if (this.muteBtn) {
      const icon = document.getElementById('mute-icon');
      if (icon) {
        icon.setAttribute('data-lucide', this.isMuted ? 'volume-x' : 'volume-2');
        if (window.lucide) {
          window.lucide.createIcons();
        }
      }
      this.muteBtn.setAttribute('aria-label', this.isMuted ? 'Unmute audio' : 'Mute audio');
    }
  },

  pauseBGM() {
    this.isSuspendedByVideo = true;
    if (this.currentBGM && !this.currentBGM.paused) {
      this.currentBGM.pause();
    }
  },

  resumeBGM() {
    this.isSuspendedByVideo = false;
    if (this.currentBGM && this.isUnlocked && !this.isMuted) {
      this.currentBGM.play().catch(e => console.warn('BGM resume failed:', e));
    }
  },

  // Stop everything
  stopAll() {
    [this.bgmOpening, this.bgmFinal].forEach(audio => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
        audio.volume = 0;
      }
    });
  }
};

window.AudioManager = AudioManager;
