// ========================================
// TASYA JOURNEY — Easter Eggs
// Hidden Stars, Secret Gallery, Birthday Cake
// ========================================

const EasterEggs = {
  logoClickCount: 0,
  logoClickTimer: null,
  starSecretMessages: [
    "You found a hidden star! ⭐ Tasya, kamu bersinar lebih terang dari bintang manapun.",
    "Another star found! 🌟 Setiap bintang di langit mengingatkanku pada senyumanmu.",
    "A golden star! ✨ Kamu adalah bintang yang paling aku syukuri kehadirannya."
  ],
  starClickCount: 0,

  init() {
    this.setupLogoClick();
    this.setupCakeEasterEgg();
  },

  // --- Secret Gallery: Logo Click 5x ---
  setupLogoClick() {
    const logo = document.getElementById('site-logo');
    if (!logo) return;

    logo.addEventListener('click', (e) => {
      e.preventDefault();
      this.logoClickCount++;

      // Reset if too slow (> 3 seconds between clicks)
      clearTimeout(this.logoClickTimer);
      this.logoClickTimer = setTimeout(() => {
        this.logoClickCount = 0;
      }, 3000);

      if (this.logoClickCount >= 5) {
        this.logoClickCount = 0;
        clearTimeout(this.logoClickTimer);
        this.showSecretGallery();
      }
    });
  },

  showSecretGallery() {
    const gallery = document.getElementById('secret-gallery');
    if (gallery) {
      gallery.classList.add('active');
    }
  },

  hideSecretGallery() {
    const gallery = document.getElementById('secret-gallery');
    if (gallery) {
      gallery.classList.remove('active');
    }
  },

  // --- Hidden Stars: Click interactive stars ---
  setupHiddenStars(containerId) {
    // We'll add a clickable star overlay on particle scenes
    const container = document.getElementById(containerId);
    if (!container) return;

    // Add a few clickable star elements
    for (let i = 0; i < 3; i++) {
      const star = document.createElement('button');
      star.className = 'hidden-star';
      star.setAttribute('aria-label', 'Hidden star');
      star.innerHTML = '<i data-lucide="star" style="color:var(--gold); pointer-events:none;"></i>';
      star.style.cssText = `
        position: absolute;
        font-size: 0.6rem;
        background: none;
        border: none;
        cursor: pointer;
        opacity: 0.3;
        transition: opacity 0.3s, transform 0.3s;
        z-index: 5;
        top: ${15 + Math.random() * 70}%;
        left: ${10 + Math.random() * 80}%;
        min-width: 44px;
        min-height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
      `;

      star.addEventListener('mouseenter', () => {
        star.style.opacity = '0.8';
        star.style.transform = 'scale(1.5)';
      });
      star.addEventListener('mouseleave', () => {
        star.style.opacity = '0.3';
        star.style.transform = 'scale(1)';
      });
      star.addEventListener('click', () => {
        this.onStarClick();
      });

      container.style.position = 'relative';
      container.appendChild(star);
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }
  },

  onStarClick() {
    const message = this.starSecretMessages[this.starClickCount % this.starSecretMessages.length];
    this.starClickCount++;
    this.showSecretMessage(message);
  },

  showSecretMessage(message) {
    // Create a temporary floating message
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.9);
      background: rgba(15, 15, 26, 0.95);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(233, 196, 106, 0.3);
      color: #E9C46A;
      padding: 1.5rem 2rem;
      border-radius: 16px;
      font-family: 'Playfair Display', serif;
      font-size: 0.95rem;
      text-align: center;
      max-width: 320px;
      z-index: 300;
      opacity: 0;
      transition: opacity 0.4s, transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      box-shadow: 0 8px 32px rgba(233, 196, 106, 0.15);
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    // Auto dismiss
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translate(-50%, -50%) scale(0.9)';
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  },

  // --- Birthday Cake: Candle blow ---
  setupCakeEasterEgg() {
    const cakeEl = document.getElementById('cake-emoji');
    const cakeOverlay = document.getElementById('cake-easter-egg');
    if (!cakeEl || !cakeOverlay) return;

    cakeEl.addEventListener('click', () => {
      this.blowCandle();
    });
  },

  showCakeEasterEgg() {
    const overlay = document.getElementById('cake-easter-egg');
    if (overlay) overlay.classList.add('active');
  },

  hideCakeEasterEgg() {
    const overlay = document.getElementById('cake-easter-egg');
    if (overlay && overlay.classList.contains('active')) {
      overlay.classList.remove('active');

      // Unlock remaining scenes (10-12) and enable scroll
      if (window.App) {
        window.App.unlockScene(10);
        window.App.unlockScene(11);
        window.App.unlockScene(12);
        window.App.unlockScroll();
      }
    }
  },

  blowCandle() {
    const cakeEl = document.getElementById('cake-emoji');
    const wishText = document.querySelector('.cake__wish-text');

    if (cakeEl) {
      // Dim the candle cake icon color & glow
      const icon = cakeEl.querySelector('svg, i');
      if (icon) {
        icon.style.color = '#6b6b6b';
        icon.style.filter = 'drop-shadow(0 0 0 transparent)';
      }
      cakeEl.style.transform = 'scale(1.2)';
      setTimeout(() => {
        cakeEl.style.transform = 'scale(1)';
      }, 300);
    }

    if (wishText) {
      wishText.textContent = 'Your wish has been made!';
      wishText.classList.add('visible');
    }

    // Auto close after a few seconds
    setTimeout(() => {
      this.hideCakeEasterEgg();

      // Auto scroll to Scene 10 after 500ms so she can see the envelope!
      if (window.App) {
        setTimeout(() => {
          const scene10 = document.getElementById('scene-10');
          if (scene10) {
            if (window.App.lenis) {
              window.App.lenis.scrollTo(scene10, { duration: 1.5 });
            } else {
              scene10.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }, 500);
      }

      // Reset
      if (cakeEl) {
        const icon = cakeEl.querySelector('svg, i');
        if (icon) {
          icon.style.color = 'var(--gold)';
          icon.style.filter = 'drop-shadow(0 0 10px rgba(233,196,106,0.3))';
        }
      }
      if (wishText) wishText.classList.remove('visible');
    }, 4000);
  }
};

window.EasterEggs = EasterEggs;
