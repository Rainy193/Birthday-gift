// ========================================
// TASYA JOURNEY — Main Controller
// Scene management, data loading, gating
// ========================================

const App = {
  memoriesData: null,
  reasonsData: null,
  hasStarted: false,
  celebrationTriggered: false,
  lenis: null,

  // Scene gating: tracks which scenes are unlocked
  // Scene 0 & 1 always visible, others start locked
  unlockedScenes: new Set([0, 1]),
  totalScenes: 13, // 0-12

  async init() {
    try {
      // Check if opened via file:// protocol
      if (window.location.protocol === 'file:') {
        this.showFileProtocolWarning();
        return; // Stop initialization
      }

      // --- RESET: Always start from top on page load/refresh ---
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);

      // Init animations module first
      Animations.init();

      // Load data
      await this.loadData();

      // Lock all scenes except 0 and 1
      this.lockAllScenes();

      // Initialize modules
      AudioManager.init();
      EasterEggs.init();

      // Start playing opening BGM as early as possible
      AudioManager.autoPlayOpening();

      // Setup loading screen
      this.startLoading();
    } catch (e) {
      console.error('Init failed:', e);
    }
  },

  showFileProtocolWarning() {
    const warning = document.createElement('div');
    warning.style.position = 'fixed';
    warning.style.inset = '0';
    warning.style.background = 'rgba(15, 15, 26, 0.98)';
    warning.style.color = '#fff';
    warning.style.zIndex = '9999';
    warning.style.display = 'flex';
    warning.style.flexDirection = 'column';
    warning.style.alignItems = 'center';
    warning.style.justifyContent = 'center';
    warning.style.fontFamily = "'Poppins', sans-serif";
    warning.style.padding = '2rem';
    warning.style.textAlign = 'center';

    warning.innerHTML = `
      <div style="max-width: 500px; background: rgba(255,255,255,0.03); border: 1px solid rgba(233,196,106,0.2); padding: 2.5rem; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
        <div style="font-size: 3rem; margin-bottom: 1rem; color: #E9C46A;">⚠️</div>
        <h2 style="font-family: 'Dancing Script', cursive; font-size: 2.5rem; margin-bottom: 1rem; color: #E9C46A;">Local Server Required</h2>
        <p style="font-size: 0.9rem; line-height: 1.6; color: #E0E0E0; margin-bottom: 1.5rem;">
          Sepertinya kamu membuka website langsung dengan melakukan klik ganda pada file <strong>index.html</strong> (protokol <code>file://</code>).
        </p>
        <p style="font-size: 0.9rem; line-height: 1.6; color: #E0E0E0; margin-bottom: 1.5rem;">
          Karena kebijakan keamanan browser, data kenangan (JSON) tidak dapat dimuat jika dijalankan secara lokal tanpa server.
        </p>
        <div style="background: rgba(233,196,106,0.1); border-left: 4px solid #E9C46A; padding: 1rem; border-radius: 6px; text-align: left; margin-bottom: 2rem;">
          <p style="font-size: 0.85rem; margin: 0; color: #E9C46A; font-weight: 600;">Cara Menjalankan:</p>
          <ol style="font-size: 0.8rem; margin: 0.5rem 0 0 1.2rem; padding: 0; color: #E0E0E0; line-height: 1.5;">
            <li>Tutup tab browser ini.</li>
            <li>Klik ganda file <strong>run.bat</strong> yang ada di dalam folder utama proyek Anda.</li>
            <li>Browser akan otomatis terbuka ke alamat <code>http://127.0.0.1:3000</code> secara aman.</li>
          </ol>
        </div>
        <p style="font-size: 0.75rem; color: #888;">Terminal/CMD yang muncul setelah klik run.bat harus tetap dibiarkan terbuka selama Anda membuka website.</p>
      </div>
    `;
    document.body.appendChild(warning);
  },

  // --- SCENE GATING ---
  lockAllScenes() {
    for (let i = 2; i <= 12; i++) {
      const scene = document.getElementById(`scene-${i}`);
      if (scene) {
        scene.classList.add('scene--locked');
      }
    }
    const photobooth = document.getElementById('scene-photobooth');
    if (photobooth) {
      photobooth.classList.add('scene--locked');
    }
  },

  unlockScene(sceneNum) {
    if (this.unlockedScenes.has(sceneNum)) return;

    const sceneId = typeof sceneNum === 'number' ? `scene-${sceneNum}` : (sceneNum.startsWith('scene-') ? sceneNum : `scene-${sceneNum}`);
    const scene = document.getElementById(sceneId);
    if (!scene) return;

    this.unlockedScenes.add(sceneNum);

    // Reveal the scene with animation
    scene.classList.remove('scene--locked');
    scene.style.opacity = '0';
    scene.style.minHeight = '';
    scene.style.maxHeight = '';
    scene.style.visibility = 'visible';
    scene.style.padding = '';
    scene.style.pointerEvents = '';

    // Use GSAP to animate in if available
    if (window.gsap) {
      gsap.to(scene, {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        onComplete: () => {
          scene.style.opacity = '';
          // Setup animations for this newly revealed scene
          this.onSceneRevealed(sceneNum);
        }
      });
    } else {
      scene.style.opacity = '1';
      this.onSceneRevealed(sceneNum);
    }

    // Refresh ScrollTrigger after DOM change
    Animations.refresh();
  },

  onSceneRevealed(sceneNum) {
    // Setup scroll-triggered animations for the newly revealed scene
    switch (sceneNum) {
      case 2:
        Animations.setupTimelineCards();
        break;
      case 3:
        Animations.setupAdventureNodes();
        break;
      case 4:
        Animations.setupSecretCards();
        ParticlesManager.initFloating('particles-scene-4');
        break;
      case 5:
        Animations.setupMuseumCards();
        break;
      case 6:
        Animations.setupCounters();
        Animations.setupAppreciationCards();
        break;
      case 7:
        // Scene 8 only unlocks when all gifts are opened (handled by GiftRoom)
        this.setupGiftRoomBGMTrigger();
        break;
      case 'photobooth':
        Animations.setupPhotoboothStrips();
        break;
      case 8:
        // Scene 9 unlocks when user clicks "Open Final Gift" (handled by openFinalDoor)
        break;
      case 9:
        Animations.setupEpilogue(); // prep for later
        break;
      case 10:
        Animations.setupLetterSections();
        break;
      case 11:
        break;
      case 12:
        ParticlesManager.initStars('particles-scene-12');
        Animations.setupEpilogue();
        break;
    }
    Animations.refresh();
  },

  // --- DATA LOADING ---
  async loadData() {
    try {
      const version = '2.0.0';
      const [memoriesRes, reasonsRes] = await Promise.all([
        fetch(`data/memories.json?v=${version}`),
        fetch(`data/reasons.json?v=${version}`)
      ]);
      this.memoriesData = await memoriesRes.json();
      this.reasonsData = await reasonsRes.json();
    } catch (e) {
      console.warn('Failed to load data files:', e);
      this.memoriesData = { milestones: [], adventures: [], museum: [] };
      this.reasonsData = { secrets: [], appreciations: [], counters: [], letter: { sections: [] }, gifts: [], epilogue: {} };
    }
  },

  // --- LOADING (Scene 0) ---
  startLoading() {
    Animations.playLoading(() => {
      // Build all scenes (content injection)
      this.buildAllContent();

      // Hide loader
      const loader = document.getElementById('scene-0');
      if (loader) {
        loader.classList.add('loaded');
        setTimeout(() => { loader.style.display = 'none'; }, 1000);
      }

      // Init Lenis smooth scroll
      this.initLenis();

      // Start Scene 1 (opening typewriter)
      this.buildScene1();

      // Init particles for Scene 1
      ParticlesManager.initStars('particles-scene-1');

      // Easter egg: hidden stars on Scene 1
      EasterEggs.setupHiddenStars('scene-1');

      // Render Lucide Icons
      if (window.lucide) {
        window.lucide.createIcons();
      }
    });
  },

  initLenis() {
    if (!window.Lenis) {
      console.warn('Lenis not loaded');
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false
    });

    if (window.gsap) {
      gsap.ticker.add((time) => { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    }

    this.lenis = lenis;
  },

  // --- Temporarily lock scrolling ---
  lockScroll() {
    if (this.lenis) this.lenis.stop();
    document.body.classList.add('scroll-locked');
  },

  unlockScroll() {
    if (this.lenis) this.lenis.start();
    document.body.classList.remove('scroll-locked');
  },

  // --- BUILD ALL CONTENT (inject data into DOM) ---
  buildAllContent() {
    this.buildScene2();
    this.buildScene3();
    this.buildScene4();
    this.buildScene5();
    this.buildScene6();
    this.buildScene7();
    this.buildScenePhotobooth();
    this.buildScene10();
    this.buildScene12();
  },

  // --- Scene 1: Opening ---
  buildScene1() {
    const beginBtn = document.getElementById('btn-begin');
    if (!beginBtn) return;

    const textContainer = document.querySelector('.opening__text');
    if (textContainer) {
      Animations.playTypewriter(textContainer, () => {
        beginBtn.classList.add('visible');
      });
    }

    beginBtn.addEventListener('click', () => {
      if (this.hasStarted) return;
      this.hasStarted = true;

      // Unlock audio with user gesture
      AudioManager.unlockAndPlayOpening();

      // Unlock Scenes 2 to 8 and the Photobooth Archive
      for (let i = 2; i <= 8; i++) {
        this.unlockScene(i);
      }
      this.unlockScene('photobooth');

      setTimeout(() => {
        const scene2 = document.getElementById('scene-2');
        if (scene2) {
          if (this.lenis) {
            this.lenis.scrollTo(scene2, { duration: 1.5 });
          } else {
            scene2.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 300);
    });
  },

  // --- Scene 2: Timeline ---
  buildScene2() {
    const container = document.getElementById('timeline-cards');
    if (!container || !this.memoriesData?.milestones) return;

    let html = '';
    this.memoriesData.milestones.forEach(m => {
      let headerHtml = '';
      if (m.isIllustration || !m.photo) {
        headerHtml = `
          <div class="timeline__card-illustration">
            <div class="timeline__card-ill-bg"></div>
            <div class="timeline__card-ill-content">
              <span class="timeline__card-ill-date">${m.date}</span>
              <div class="timeline__card-ill-icon">
                <i data-lucide="${m.illustrationIcon || 'flower-2'}"></i>
              </div>
              <span class="timeline__card-ill-subtitle">${m.title}</span>
            </div>
          </div>
        `;
      } else {
        headerHtml = `
          <img class="timeline__card-image" src="${m.photo}" alt="${m.title}" 
               loading="lazy" onerror="this.style.background='linear-gradient(135deg, #F5D7D7, #FAF4F1)'">
        `;
      }

      html += `
        <div class="timeline__card">
          ${headerHtml}
          <div class="timeline__card-body">
            <div class="timeline__card-date">${m.date}</div>
            <h3 class="timeline__card-title">${m.title}</h3>
            <p class="timeline__card-story">${m.story}</p>
          </div>
        </div>
      `;
    });
    container.innerHTML = html;

    // Setup scroll tracking for fade gradient + hint
    this.setupTimelineScroll(container);
  },

  setupTimelineScroll(scrollContainer) {
    const hint = document.getElementById('timeline-hint');
    let hasScrolled = false;

    const updateScrollState = () => {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
      const maxScroll = scrollWidth - clientWidth;

      if (maxScroll <= 0) {
        scrollContainer.classList.remove('scrolled-end', 'scrolled-mid');
        if (hint) hint.classList.add('hidden');
        return;
      }

      if (!hasScrolled && scrollLeft > 20) {
        hasScrolled = true;
        if (hint) hint.classList.add('hidden');
      }

      if (scrollLeft <= 5) {
        scrollContainer.classList.remove('scrolled-end', 'scrolled-mid');
      } else if (scrollLeft >= maxScroll - 5) {
        scrollContainer.classList.remove('scrolled-mid');
        scrollContainer.classList.add('scrolled-end');
      } else {
        scrollContainer.classList.remove('scrolled-end');
        scrollContainer.classList.add('scrolled-mid');
      }
    };

    scrollContainer.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();

    // Map vertical mouse wheel scroll to horizontal scroll inside timeline container
    scrollContainer.addEventListener('wheel', (e) => {
      if (e.deltaY !== 0) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
        const maxScroll = scrollWidth - clientWidth;

        // Check if we can scroll right or left
        const canScrollRight = scrollLeft < maxScroll - 1;
        const canScrollLeft = scrollLeft > 1;

        if ((e.deltaY > 0 && canScrollRight) || (e.deltaY < 0 && canScrollLeft)) {
          e.preventDefault();
          scrollContainer.scrollLeft += e.deltaY;
        }
      }
    }, { passive: false });

    // Drag-to-scroll / grab-to-scroll implementation for desktop mouse users
    let isDown = false;
    let startX;
    let scrollLeftVal;

    scrollContainer.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return; // Only left click
      isDown = true;
      scrollContainer.classList.add('active-drag');
      startX = e.pageX - scrollContainer.offsetLeft;
      scrollLeftVal = scrollContainer.scrollLeft;
      scrollContainer.style.scrollSnapType = 'none';
      scrollContainer.style.scrollBehavior = 'auto'; // Disable transitions during dragging
    });

    const stopDragging = () => {
      if (!isDown) return;
      isDown = false;
      scrollContainer.classList.remove('active-drag');
      scrollContainer.style.scrollSnapType = 'x mandatory';
      scrollContainer.style.scrollBehavior = '';
    };

    scrollContainer.addEventListener('mouseleave', stopDragging);
    scrollContainer.addEventListener('mouseup', stopDragging);

    scrollContainer.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scrollContainer.offsetLeft;
      const walk = (x - startX) * 1.5; // Multiplier for dragging speed
      scrollContainer.scrollLeft = scrollLeftVal - walk;
    });
  },

  // --- Scene 3: Adventures ---
  buildScene3() {
    const container = document.getElementById('adventures-map');
    if (!container || !this.memoriesData?.adventures) return;

    let html = '';
    this.memoriesData.adventures.forEach(a => {
      html += `
        <div class="adventure-node" data-adventure-id="${a.id}" role="button" tabindex="0" aria-label="Open ${a.title}">
          <div class="adventure-node__icon"><i data-lucide="${a.icon}"></i></div>
          <div class="adventure-node__label">${a.title}</div>
        </div>
      `;
    });
    container.innerHTML = html;

    container.querySelectorAll('.adventure-node').forEach(node => {
      const handler = () => {
        const id = node.dataset.adventureId;
        const adventure = this.memoriesData.adventures.find(a => a.id === id);
        if (adventure) {
          node.classList.add('visited');
          this.showAdventureModal(adventure);
        }
      };
      node.addEventListener('click', handler);
      node.addEventListener('keydown', e => { if (e.key === 'Enter') handler(); });
    });
  },

  showAdventureModal(adventure) {
    const overlay = document.getElementById('adventure-modal-overlay');
    const modal = document.getElementById('adventure-modal');
    if (!overlay || !modal) return;

    modal.querySelector('.modal__image').src = adventure.photo;
    modal.querySelector('.modal__image').alt = adventure.title;
    modal.querySelector('.modal__title').textContent = adventure.title;
    modal.querySelector('.modal__text').textContent = adventure.story;

    overlay.classList.add('active');
    this.lockScroll();
  },

  // --- Scene 4: Secrets ---
  buildScene4() {
    const container = document.getElementById('secrets-grid');
    if (!container || !this.reasonsData?.secrets) return;

    let html = '';
    this.reasonsData.secrets.forEach((s, i) => {
      html += `
        <div class="secret-card" data-secret-index="${i}" role="button" tabindex="0" aria-label="${s.title || 'Love Item'}">
          <div class="secret-card__front">
            <div class="secret-card__front-icon"><i data-lucide="${s.icon || 'heart'}"></i></div>
            <div class="secret-card__front-label">${s.title || 'Love Item'}</div>
          </div>
          <div class="secret-card__back">
            <p class="secret-card__back-text">${s.text}</p>
          </div>
        </div>
      `;
    });
    container.innerHTML = html;

    container.querySelectorAll('.secret-card').forEach(card => {
      const handler = () => card.classList.toggle('revealed');
      card.addEventListener('click', handler);
      card.addEventListener('keydown', e => { if (e.key === 'Enter') handler(); });
    });

    if (window.lucide) {
      window.lucide.createIcons();
    }
  },

  // --- Scene 5: Museum ---
  buildScene5() {
    const container = document.getElementById('museum-grid');
    if (!container || !this.memoriesData?.museum) return;

    let html = '';
    this.memoriesData.museum.forEach(ex => {
      html += `
        <div class="exhibit-card" data-exhibit-id="${ex.id}" role="button" tabindex="0" aria-label="Open exhibit ${ex.exhibitNumber}: ${ex.category}">
          <span class="exhibit-card__number">Exhibit #${String(ex.exhibitNumber).padStart(2, '0')}</span>
          <div class="exhibit-card__image-wrapper">
            <img class="exhibit-card__image" src="${ex.photo}" alt="${ex.category}" 
                 loading="lazy" onerror="this.style.background='linear-gradient(135deg, #F5D7D7, #FAF4F1)'">
          </div>
          <div class="exhibit-card__body">
            <h3 class="exhibit-card__category">${ex.category}</h3>
            <p class="exhibit-card__story">${ex.story}</p>
          </div>
        </div>
      `;
    });
    container.innerHTML = html;

    // Attach click and keyboard listeners for full photo zoom popup modal
    container.querySelectorAll('.exhibit-card').forEach(card => {
      const handler = () => {
        const img = card.querySelector('.exhibit-card__image');
        const category = card.querySelector('.exhibit-card__category').textContent;
        const story = card.querySelector('.exhibit-card__story').textContent;
        const num = card.querySelector('.exhibit-card__number').textContent;
        if (img) {
          this.showMuseumModal(img.src, category, story, num);
        }
      };
      card.addEventListener('click', handler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handler();
      });
    });
  },

  // --- Scene 6: Counters + Appreciation ---
  buildScene6() {
    const countersContainer = document.getElementById('counters-container');
    if (countersContainer && this.reasonsData?.counters) {
      let html = '';
      this.reasonsData.counters.forEach(c => {
        html += `
          <div class="counter-item">
            <div class="counter-item__value" data-target="${c.value}" data-suffix="${c.suffix}">0</div>
            <div class="counter-item__label">${c.label}</div>
          </div>
        `;
      });
      countersContainer.innerHTML = html;
    }

    const appreciationContainer = document.getElementById('appreciation-cards');
    if (appreciationContainer && this.reasonsData?.appreciations) {
      let html = '';
      this.reasonsData.appreciations.forEach(a => {
        html += `<div class="appreciation-card">"${a.text}"</div>`;
      });
      appreciationContainer.innerHTML = html;
    }
  },

  // --- Scene 7: Gift Room ---
  buildScene7() {
    const container = document.getElementById('gifts-grid');
    if (!container || !this.reasonsData?.gifts) return;

    let html = '';
    this.reasonsData.gifts.forEach((g, i) => {
      html += `
        <div class="gift-box" data-gift-id="${g.id}" role="button" tabindex="0" aria-label="Open gift ${i + 1}: ${g.title}">
          <span class="gift-box__number">#${i + 1}</span>
          <div class="gift-box__icon"><i data-lucide="${g.icon || 'gift'}"></i></div>
          <div class="gift-box__label">${g.title}</div>
        </div>
      `;
    });
    container.innerHTML = html;

    GiftRoom.init(this.reasonsData.gifts, () => {
      this.onAllGiftsOpened();
    });
  },

  // --- Scene Photobooth: Archive ---
  buildScenePhotobooth() {
    const container = document.getElementById('photobooth-collage');
    if (!container || !this.memoriesData?.photobooth) return;

    // Predefined rotations for scrapbook look
    const rotations = [
      'pb-rotate-left-sm',
      'pb-rotate-right-sm',
      'pb-rotate-left-md',
      'pb-rotate-right-md'
    ];

    let html = '';
    this.memoriesData.photobooth.forEach((pb, i) => {
      const rotationClass = rotations[i % rotations.length];
      html += `
        <div class="photobooth-strip ${rotationClass}" data-photobooth-id="${pb.id}" role="button" tabindex="0" aria-label="Open photobooth strip ${i + 1}">
          <img src="${pb.image}" alt="Photobooth strip ${i + 1}" loading="lazy" onerror="this.parentElement.style.display='none'">
        </div>
      `;
    });
    container.innerHTML = html;

    // Attach click and enter key listeners for popup + random sway animation parameters
    container.querySelectorAll('.photobooth-strip').forEach(strip => {
      // Set random animation values for natural variations
      strip.style.setProperty('--sway-duration', `${4 + Math.random() * 2.5}s`);
      strip.style.setProperty('--sway-delay', `${-Math.random() * 5}s`);

      const img = strip.querySelector('img');
      if (img) {
        const handler = () => {
          this.showPhotoboothModal(img.src);
        };
        strip.addEventListener('click', handler);
        strip.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') handler();
        });
      }
    });
  },

  showPhotoboothModal(imageSrc) {
    const overlay = document.getElementById('photobooth-modal-overlay');
    const modal = document.getElementById('photobooth-modal');
    if (!overlay || !modal) return;

    const img = modal.querySelector('.photobooth-modal__image');
    if (img) img.src = imageSrc;

    overlay.classList.add('active');
    this.lockScroll();
  },

  showMuseumModal(imageSrc, category, story, exhibitNum) {
    const overlay = document.getElementById('adventure-modal-overlay');
    const modal = document.getElementById('adventure-modal');
    if (!overlay || !modal) return;

    const img = modal.querySelector('.modal__image');
    const title = modal.querySelector('.modal__title');
    const text = modal.querySelector('.modal__text');

    if (img) {
      img.src = imageSrc;
      img.alt = category;
    }
    if (title) title.textContent = `${exhibitNum} — ${category}`;
    if (text) text.textContent = story;

    overlay.classList.add('active');
    this.lockScroll();
  },

  onAllGiftsOpened() {
    // Unlock Scene 8 (Final Door) when all gifts are opened
    this.unlockScene(8);

    const finalBtn = document.getElementById('btn-final-door');
    if (finalBtn) {
      finalBtn.style.animation = 'pulseGlow 1.5s ease-in-out infinite';
    }

    // Auto-scroll to Final Door
    setTimeout(() => {
      const scene8 = document.getElementById('scene-8');
      if (scene8) {
        if (this.lenis) {
          this.lenis.scrollTo(scene8, { duration: 1.5 });
        } else {
          scene8.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 500);
  },

  // --- Scene 8: Final Door ---
  setupFinalDoor() {
    const btn = document.getElementById('btn-final-door');
    if (!btn) return;

    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      this.openFinalDoor();
    });
  },

  openFinalDoor() {
    const door = document.querySelector('.door');
    const flash = document.getElementById('flash-overlay');

    // Lock scrolling during transition
    this.lockScroll();

    if (door) door.classList.add('opening');

    setTimeout(() => {
      if (flash) flash.classList.add('active');

      // Unlock Scene 9 (Celebration) first. Scenes 10-12 unlock after blowing cake candles.
      this.unlockScene(9);

      setTimeout(() => {
        if (flash) flash.classList.remove('active');
        // Do NOT unlock scroll yet; it will be unlocked when the cake overlay is closed.

        const scene9 = document.getElementById('scene-9');
        if (scene9) {
          if (this.lenis) {
            this.lenis.scrollTo(scene9, { duration: 0.5 });
          } else {
            scene9.scrollIntoView({ behavior: 'smooth' });
          }
        }
        this.triggerCelebration();
      }, 800);
    }, 1200);
  },

  // --- Scene 9: Celebration ---
  setupCelebrationTrigger() {
    if (window.ScrollTrigger) {
      ScrollTrigger.create({
        trigger: '#scene-9',
        start: 'top 60%',
        once: true,
        onEnter: () => { this.triggerCelebration(); }
      });
    }
  },

  triggerCelebration() {
    if (this.celebrationTriggered) return;
    this.celebrationTriggered = true;

    Animations.playCelebration();
    ParticlesManager.initConfetti('particles-scene-9');

    // Show cake modal after a short delay to let celebration text animate in
    setTimeout(() => {
      EasterEggs.showCakeEasterEgg();
      this.lockScroll(); // Keep scroll locked
    }, 1500);
  },

  setupGiftRoomBGMTrigger() {
    if (window.ScrollTrigger) {
      ScrollTrigger.create({
        trigger: '#scene-7',
        start: 'top 70%',
        once: true,
        onEnter: () => {
          if (window.AudioManager) {
            window.AudioManager.crossfadeToFinal();
          }
        }
      });
    }
  },

  // --- Scene 10: Letter ---
  buildScene10() {
    const letterContainer = document.getElementById('letter-sections');
    if (!letterContainer || !this.reasonsData?.letter?.sections) return;

    let html = '';
    this.reasonsData.letter.sections.forEach(section => {
      html += `
        <div class="letter-section">
          <h3 class="letter-section__title">${section.title}</h3>
          <p class="letter-section__text">${section.content}</p>
        </div>
      `;
    });
    letterContainer.innerHTML = html;

    const envelope = document.getElementById('envelope');
    if (envelope) {
      const openEnvelope = () => {
        envelope.classList.add('opened');
        const letterContent = document.getElementById('letter-content');
        if (letterContent) {
          setTimeout(() => {
            letterContent.classList.add('visible');
            Animations.setupLetterSections();
            Animations.refresh();
          }, 800);
        }
      };

      envelope.addEventListener('click', () => {
        if (envelope.classList.contains('opened')) return;

        const password = this.reasonsData?.letter?.password;
        if (password) {
          const overlay = document.getElementById('letter-password-modal-overlay');
          const input = document.getElementById('letter-password-input');
          if (overlay && input) {
            overlay.classList.add('active');
            this.lockScroll();
            setTimeout(() => input.focus(), 300);
          }
        } else {
          openEnvelope();
        }
      });

      // Bind password check once
      const password = this.reasonsData?.letter?.password;
      if (password) {
        const overlay = document.getElementById('letter-password-modal-overlay');
        const input = document.getElementById('letter-password-input');
        const btn = document.getElementById('letter-password-btn');

        if (overlay && input && btn) {
          const checkPassword = () => {
            if (input.value === password) {
              overlay.classList.remove('active');
              this.unlockScroll();
              openEnvelope();
            } else {
              input.classList.add('error');
              input.value = '';
              setTimeout(() => {
                input.classList.remove('error');
                input.focus();
              }, 500);
            }
          };

          btn.addEventListener('click', checkPassword);
          input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') checkPassword();
          });
        }
      }
    }
  },

  // --- Scene 11: Video ---
  setupVideoPlayer() {
    const overlay = document.getElementById('video-overlay');
    const video = document.getElementById('main-video');
    if (!overlay || !video) return;

    overlay.addEventListener('click', () => {
      video.play().then(() => {
        overlay.classList.add('hidden');
        if (window.AudioManager) window.AudioManager.pauseBGM();
      }).catch(e => console.warn('Video play failed:', e));
    });

    video.addEventListener('click', () => {
      if (!video.paused) {
        video.pause();
        overlay.classList.remove('hidden');
        if (window.AudioManager) window.AudioManager.resumeBGM();
      }
    });

    video.addEventListener('ended', () => {
      overlay.classList.remove('hidden');
      if (window.AudioManager) window.AudioManager.resumeBGM();
    });

    video.addEventListener('error', () => {
      const fallback = document.getElementById('video-fallback');
      if (fallback) fallback.style.display = 'block';
    });
  },

  // --- Scene 12: Epilogue ---
  buildScene12() {
    const counterValue = document.getElementById('epilogue-days');
    if (counterValue && this.reasonsData?.epilogue?.togetherSince) {
      const since = new Date(this.reasonsData.epilogue.togetherSince);
      const now = new Date();
      const diffMs = now - since;
      const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      counterValue.textContent = days.toLocaleString();
    }
  },

  // --- MODAL SYSTEM ---
  setupModals() {
    document.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const overlayId = btn.dataset.modalClose;
        const overlay = document.getElementById(overlayId);
        if (overlay) overlay.classList.remove('active');
        if (overlayId === 'gift-modal-overlay') {
          GiftRoom.closeModal();
        } else {
          this.unlockScroll();
        }
      });
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.classList.remove('active');
          if (overlay.id === 'gift-modal-overlay') {
            GiftRoom.closeModal();
          } else {
            this.unlockScroll();
          }
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        let modalClosed = false;
        document.querySelectorAll('.modal-overlay.active').forEach(overlay => {
          overlay.classList.remove('active');
          if (overlay.id === 'gift-modal-overlay') {
            GiftRoom.closeModal();
          } else {
            modalClosed = true;
          }
        });
        EasterEggs.hideSecretGallery();
        EasterEggs.hideCakeEasterEgg();
        if (modalClosed) this.unlockScroll();
      }
    });
  }
};

// --- BOOT ---
document.addEventListener('DOMContentLoaded', () => {
  App.init();
  App.setupFinalDoor();
  App.setupVideoPlayer();
  App.setupModals();
  App.setupCelebrationTrigger();
});

window.App = App;
