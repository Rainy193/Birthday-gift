// ========================================
// TASYA JOURNEY — Gift Room Logic
// Gift state tracking, reveal, gating
// ========================================

const GiftRoom = {
  gifts: {},
  totalGifts: 5,
  openedCount: 0,
  onAllOpened: null, // callback

  init(giftsData, onAllOpened) {
    this.onAllOpened = onAllOpened;
    this.openedCount = 0;
    this.gifts = {};

    giftsData.forEach(g => {
      this.gifts[g.id] = { ...g, opened: false };
    });

    this.totalGifts = giftsData.length;
    this.updateProgress();
    this.bindEvents();
  },

  bindEvents() {
    const giftBoxes = document.querySelectorAll('.gift-box');
    giftBoxes.forEach(box => {
      box.addEventListener('click', () => {
        const giftId = box.dataset.giftId;
        if (giftId) this.openGift(giftId, box);
      });
    });
  },

  openGift(giftId, boxElement) {
    const gift = this.gifts[giftId];
    if (!gift) return;

    // Mark as opened
    if (!gift.opened) {
      gift.opened = true;
      this.openedCount++;
      boxElement.classList.add('opened');
      this.updateProgress();
    }

    // Show gift content in modal
    this.showGiftModal(gift);

    // Check if all opened
    if (this.openedCount >= this.totalGifts) {
      this.onAllOpened?.();
    }
  },

  showGiftModal(gift) {
    const modal = document.getElementById('gift-modal');
    const overlay = document.getElementById('gift-modal-overlay');
    if (!modal || !overlay) return;

    const contentEl = modal.querySelector('.gift-modal__content');
    if (!contentEl) return;

    // Build content based on gift type
    let html = `
      <div class="gift-modal__icon"><i data-lucide="${gift.icon || 'gift'}"></i></div>
      <h3 class="gift-modal__title">${gift.title}</h3>
    `;

    switch (gift.type) {
      case 'photo':
        html += `
          <img src="${gift.photo}" alt="${gift.title}" 
               style="width:100%; max-height:260px; object-fit:contain; border-radius:12px; margin:1rem 0 0.5rem 0; background:rgba(0,0,0,0.25);"
               onerror="this.style.display='none'">
          <p style="color:var(--text-light-secondary); font-style:italic; font-size:0.9rem; line-height:1.5; margin-top:0.5rem; padding:0 0.5rem;">${gift.caption || ''}</p>
        `;
        break;

      case 'playlist':
        html += `<ul class="playlist">`;
        (gift.songs || []).forEach((song, i) => {
          html += `
            <li class="playlist__item">
              <span class="playlist__item-number">${i + 1}</span>
              <div>
                <div class="playlist__item-title">${song.title}</div>
                <div class="playlist__item-artist">${song.artist}</div>
              </div>
            </li>
          `;
        });
        html += `</ul>`;
        break;

      case 'voicenote':
        if (gift.password) {
          html += `
            <div class="password-box" id="gift-lock-box">
              <p style="color:var(--text-light-secondary); font-size:0.85rem; margin-bottom:0.75rem; line-height:1.5;">Rekaman suara ini dikunci dengan kata sandi.<br>Masukkan kata sandi untuk mendengarkannya:</p>
              <input type="password" class="password-input" id="gift-password-input" placeholder="Kata sandi...">
              <button class="password-btn" id="gift-password-btn">Buka</button>
            </div>
            <div class="hidden" id="gift-voicenote-content">
              <p style="color:var(--text-light-secondary); font-style:italic; margin-bottom:1rem;">${gift.caption || ''}</p>
              <div class="audio-player" id="gift-audio-player">
                <button class="audio-player__btn" id="gift-audio-play" aria-label="Play voice note">
                  <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
                    <path d="M1 1L13 8L1 15V1Z" fill="currentColor"/>
                  </svg>
                </button>
                <div class="audio-player__progress">
                  <div class="audio-player__progress-fill" id="gift-audio-progress"></div>
                </div>
                <span class="audio-player__time" id="gift-audio-time">0:00</span>
              </div>
            </div>
          `;
        } else {
          html += `
            <p style="color:var(--text-light-secondary); font-style:italic; margin-bottom:1rem;">${gift.caption || ''}</p>
            <div class="audio-player" id="gift-audio-player">
              <button class="audio-player__btn" id="gift-audio-play" aria-label="Play voice note">
                <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
                  <path d="M1 1L13 8L1 15V1Z" fill="currentColor"/>
                </svg>
              </button>
              <div class="audio-player__progress">
                <div class="audio-player__progress-fill" id="gift-audio-progress"></div>
              </div>
              <span class="audio-player__time" id="gift-audio-time">0:00</span>
            </div>
          `;
        }
        break;

      case 'video':
        html += `
          <p style="color:var(--text-light-secondary); font-style:italic; margin-bottom:1rem;">${gift.caption || ''}</p>
          <div style="position:relative; border-radius:12px; overflow:hidden; background:#000; margin:1rem 0; height:420px; max-height:55vh; display:flex; align-items:center; justify-content:center;">
            <video id="gift-video" style="width:100%; height:100%; object-fit:contain; display:block;" preload="metadata" playsinline>
              <source src="${gift.video}" type="video/mp4">
            </video>
            <div class="video-player__overlay" id="gift-video-overlay" onclick="GiftRoom.playGiftVideo()">
              <div class="video-player__play-btn">
                <div class="video-player__play-icon"></div>
              </div>
            </div>
          </div>
        `;
        break;

      case 'letter':
        if (gift.password) {
          html += `
            <div class="password-box" id="gift-lock-box">
              <p style="color:var(--text-light-secondary); font-size:0.85rem; margin-bottom:0.75rem; line-height:1.5;">Surat ini dikunci dengan kata sandi.<br>Masukkan kata sandi untuk membacanya:</p>
              <input type="password" class="password-input" id="gift-password-input" placeholder="Kata sandi...">
              <button class="password-btn" id="gift-password-btn">Buka</button>
            </div>
            <div class="mini-letter hidden" id="gift-letter-content">${gift.content || ''}</div>
          `;
        } else {
          html += `
            <div class="mini-letter">${gift.content || ''}</div>
          `;
        }
        break;

      default:
        html += `<p style="color:var(--text-light-secondary);">🎁 A special gift for you!</p>`;
    }

    contentEl.innerHTML = html;
    overlay.classList.add('active');
    if (window.App && typeof window.App.lockScroll === 'function') {
      window.App.lockScroll();
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Setup password input validation if gift is password protected
    if (gift.password) {
      const lockBox = document.getElementById('gift-lock-box');
      const passwordInput = document.getElementById('gift-password-input');
      const passwordBtn = document.getElementById('gift-password-btn');
      
      const contentId = gift.type === 'letter' ? 'gift-letter-content' : 'gift-voicenote-content';
      const letterContent = document.getElementById(contentId);

      if (passwordBtn && passwordInput && letterContent) {
        const checkPassword = () => {
          if (passwordInput.value === gift.password) {
            lockBox.classList.add('hidden');
            letterContent.classList.remove('hidden');
            letterContent.style.opacity = '0';
            setTimeout(() => {
              letterContent.style.transition = 'opacity 0.6s ease';
              letterContent.style.opacity = '1';
            }, 50);
          } else {
            passwordInput.classList.add('error');
            passwordInput.value = '';
            setTimeout(() => {
              passwordInput.classList.remove('error');
              passwordInput.focus();
            }, 500);
          }
        };

        passwordBtn.addEventListener('click', checkPassword);
        passwordInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') checkPassword();
        });

        // Autofocus password field
        setTimeout(() => passwordInput.focus(), 300);
      }
    }

    // Setup audio player if voice note
    if (gift.type === 'voicenote') {
      this.setupGiftAudio(gift.audio);
    }
    // Setup video player if video gift
    if (gift.type === 'video') {
      this.setupGiftVideoEvents();
    }
  },

  setupGiftAudio(audioSrc) {
    const version = '2.0.0';
    const audio = new Audio(`${audioSrc}?v=${version}`);
    const playBtn = document.getElementById('gift-audio-play');
    const progressFill = document.getElementById('gift-audio-progress');
    const timeEl = document.getElementById('gift-audio-time');
    let isPlaying = false;

    if (!playBtn) return;

    const formatTime = (seconds) => {
      const m = Math.floor(seconds / 60);
      const s = Math.floor(seconds % 60);
      return `${m}:${s.toString().padStart(2, '0')}`;
    };

    playBtn.addEventListener('click', async () => {
      try {
        if (isPlaying) {
          audio.pause();
          isPlaying = false;
          playBtn.innerHTML = `<svg width="14" height="16" viewBox="0 0 14 16" fill="none"><path d="M1 1L13 8L1 15V1Z" fill="currentColor"/></svg>`;
          if (window.AudioManager) window.AudioManager.resumeBGM();
        } else {
          await audio.play();
          isPlaying = true;
          playBtn.innerHTML = `<svg width="12" height="16" viewBox="0 0 12 16" fill="none"><rect x="0" y="0" width="4" height="16" fill="currentColor"/><rect x="8" y="0" width="4" height="16" fill="currentColor"/></svg>`;
          if (window.AudioManager) window.AudioManager.pauseBGM();
        }
      } catch (e) {
        console.warn('Gift audio play failed:', e);
      }
    });

    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        const pct = (audio.currentTime / audio.duration) * 100;
        if (progressFill) progressFill.style.width = pct + '%';
        if (timeEl) timeEl.textContent = formatTime(audio.currentTime);
      }
    });

    audio.addEventListener('ended', () => {
      isPlaying = false;
      playBtn.innerHTML = `<svg width="14" height="16" viewBox="0 0 14 16" fill="none"><path d="M1 1L13 8L1 15V1Z" fill="currentColor"/></svg>`;
      if (progressFill) progressFill.style.width = '0%';
      if (window.AudioManager) window.AudioManager.resumeBGM();
    });

    audio.addEventListener('error', () => {
      if (timeEl) timeEl.textContent = '--:--';
    });

    // Store reference for cleanup
    this._giftAudio = audio;
  },

  playGiftVideo() {
    const video = document.getElementById('gift-video');
    const overlay = document.getElementById('gift-video-overlay');
    if (video) {
      video.play().then(() => {
        if (overlay) overlay.classList.add('hidden');
        if (window.AudioManager) window.AudioManager.pauseBGM();
      }).catch(e => console.warn('Gift video play failed:', e));
    }
  },

  setupGiftVideoEvents() {
    const video = document.getElementById('gift-video');
    const overlay = document.getElementById('gift-video-overlay');
    if (!video) return;

    video.addEventListener('click', () => {
      if (!video.paused) {
        video.pause();
        if (overlay) overlay.classList.remove('hidden');
        if (window.AudioManager) window.AudioManager.resumeBGM();
      }
    });

    video.addEventListener('ended', () => {
      if (overlay) overlay.classList.remove('hidden');
      if (window.AudioManager) window.AudioManager.resumeBGM();
    });
  },

  closeModal() {
    const overlay = document.getElementById('gift-modal-overlay');
    if (overlay) overlay.classList.remove('active');
    if (window.App && typeof window.App.unlockScroll === 'function') {
      window.App.unlockScroll();
    }

    let wasPlayingMedia = false;

    // Cleanup audio/video
    if (this._giftAudio) {
      this._giftAudio.pause();
      this._giftAudio = null;
      wasPlayingMedia = true;
    }
    const giftVideo = document.getElementById('gift-video');
    if (giftVideo) {
      if (!giftVideo.paused) wasPlayingMedia = true;
      giftVideo.pause();
    }

    if (wasPlayingMedia && window.AudioManager) {
      window.AudioManager.resumeBGM();
    }
  },

  updateProgress() {
    const progressEl = document.getElementById('gifts-progress');
    if (progressEl) {
      progressEl.textContent = `${this.openedCount} / ${this.totalGifts} Gifts Opened`;
    }

    // Update final door button
    const finalBtn = document.getElementById('btn-final-door');
    if (finalBtn) {
      if (this.openedCount >= this.totalGifts) {
        finalBtn.disabled = false;
        finalBtn.textContent = '✨ Open Final Gift ✨';
      } else {
        finalBtn.disabled = true;
        finalBtn.textContent = `Open all ${this.totalGifts} gifts first...`;
      }
    }
  }
};

window.GiftRoom = GiftRoom;
