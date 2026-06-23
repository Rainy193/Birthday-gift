// ========================================
// TASYA JOURNEY — Animations Module
// GSAP + ScrollTrigger timelines per scene
// ========================================

const Animations = {
  init() {
    // Register GSAP plugins
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Always play animations for the full storytelling experience
    this.reducedMotion = false;
  },

  // --- Scene 0: Loading ---
  playLoading(onComplete) {
    const bar = document.querySelector('.loader__bar');
    const textEl = document.querySelector('.loader__text');
    const logo = document.querySelector('.loader__logo');
    const loadingTexts = ['Loading Memories...', 'Loading Happiness...', 'Loading Surprises...', 'Almost Ready...'];
    
    if (!bar || !textEl) {
      onComplete?.();
      return;
    }

    let textIndex = 0;
    const textInterval = setInterval(() => {
      textIndex = (textIndex + 1) % loadingTexts.length;
      textEl.textContent = loadingTexts[textIndex];
    }, 1000);

    // Animate progress bar
    const tl = gsap.timeline({
      onComplete: () => {
        clearInterval(textInterval);
        // Show logo
        if (logo) {
          logo.classList.add('visible');
        }
        // Wait a moment then complete
        setTimeout(() => {
          onComplete?.();
        }, 1200);
      }
    });

    tl.to(bar, {
      width: '100%',
      duration: this.reducedMotion ? 0.5 : 3.5,
      ease: 'power1.inOut'
    });

    textEl.textContent = loadingTexts[0];
  },

  // --- Scene 1: Opening Typewriter ---
  playTypewriter(container, onComplete) {
    const paragraphs = container.querySelectorAll('p[data-typewriter]');
    if (!paragraphs.length) {
      onComplete?.();
      return;
    }

    if (this.reducedMotion) {
      // Skip typewriter, show all text immediately
      paragraphs.forEach(p => {
        p.textContent = p.dataset.typewriter || '';
        p.classList.add('visible');
      });
      onComplete?.();
      return;
    }

    let pIndex = 0;

    const typeNext = () => {
      if (pIndex >= paragraphs.length) {
        onComplete?.();
        return;
      }

      const p = paragraphs[pIndex];
      const fullText = p.dataset.typewriter || '';
      p.classList.add('visible');
      p.textContent = '';

      let charIndex = 0;
      const cursor = document.createElement('span');
      cursor.className = 'typewriter-cursor';
      p.appendChild(cursor);

      const typeChar = () => {
        if (charIndex < fullText.length) {
          // Insert char before cursor
          cursor.before(document.createTextNode(fullText[charIndex]));
          charIndex++;
          setTimeout(typeChar, 35 + Math.random() * 25);
        } else {
          // Remove cursor, move to next paragraph
          setTimeout(() => {
            cursor.remove();
            pIndex++;
            setTimeout(typeNext, 400);
          }, 300);
        }
      };

      typeChar();
    };

    typeNext();
  },

  // --- Scene 2: Timeline Cards ---
  setupTimelineCards() {
    const cards = document.querySelectorAll('.timeline__card');
    if (!cards.length || !window.ScrollTrigger) return;

    cards.forEach((card, i) => {
      gsap.fromTo(card, 
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: i * 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    });
  },

  // --- Scene 3: Adventure Nodes ---
  setupAdventureNodes() {
    const nodes = document.querySelectorAll('.adventure-node');
    if (!nodes.length || !window.ScrollTrigger) return;

    gsap.fromTo(nodes,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: '#scene-3 .adventures__map',
          start: 'top 80%',
          toggleActions: 'play none none none',
          once: true
        }
      }
    );
  },

  // --- Scene 4: Secret Cards Float Delay ---
  setupSecretCards() {
    const cards = document.querySelectorAll('.secret-card');
    cards.forEach((card, i) => {
      card.style.setProperty('--float-duration', `${3.5 + Math.random() * 2}s`);
      card.style.setProperty('--float-delay', `${i * 0.2}s`);
    });

    if (!window.ScrollTrigger) return;

    gsap.fromTo(cards,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#scene-4 .secrets__grid',
          start: 'top 85%',
          toggleActions: 'play none none none',
          once: true
        }
      }
    );
  },

  // --- Scene 5: Museum Exhibits ---
  setupMuseumCards() {
    const cards = document.querySelectorAll('.exhibit-card');
    if (!cards.length || !window.ScrollTrigger) return;

    gsap.fromTo(cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#scene-5 .museum__grid',
          start: 'top 80%',
          toggleActions: 'play none none none',
          once: true
        }
      }
    );
  },

  // --- Scene Photobooth: Archive ---
  setupPhotoboothStrips() {
    const strips = document.querySelectorAll('.photobooth-strip');
    if (!strips.length || !window.ScrollTrigger) return;

    gsap.fromTo(strips,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#scene-photobooth .photobooth__collage',
          start: 'top 80%',
          toggleActions: 'play none none none',
          once: true
        }
      }
    );
  },

  // --- Scene 6: Counter Animation ---
  setupCounters() {
    const counters = document.querySelectorAll('.counter-item__value');
    if (!counters.length) return;

    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target) || 0;
      const suffix = counter.dataset.suffix || '';

      if (!window.ScrollTrigger) {
        counter.textContent = target.toLocaleString() + suffix;
        return;
      }

      ScrollTrigger.create({
        trigger: counter,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: this.reducedMotion ? 0.3 : 2,
            ease: 'power2.out',
            onUpdate: () => {
              counter.textContent = Math.round(obj.val).toLocaleString() + suffix;
            }
          });
        }
      });
    });
  },

  // --- Scene 6: Appreciation Cards ---
  setupAppreciationCards() {
    const cards = document.querySelectorAll('.appreciation-card');
    if (!cards.length || !window.ScrollTrigger) return;

    gsap.fromTo(cards,
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: cards[0].parentElement,
          start: 'top 80%',
          toggleActions: 'play none none none',
          once: true
        }
      }
    );
  },

  // --- Scene 9: Celebration Reveal ---
  playCelebration() {
    const text = document.querySelector('.celebration__text');
    if (text) {
      text.classList.add('visible');
    }
  },

  // --- Scene 10: Letter Sections ---
  setupLetterSections() {
    const sections = document.querySelectorAll('.letter-section');
    if (!sections.length || !window.ScrollTrigger) return;

    sections.forEach((section, i) => {
      gsap.fromTo(section,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: i * 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    });
  },

  // --- Scene 12: Epilogue ---
  setupEpilogue() {
    const elements = ['#scene-12 .epilogue__closing', '#scene-12 .epilogue__counter', '#scene-12 .epilogue__final'];
    if (!window.ScrollTrigger) return;

    elements.forEach((selector, i) => {
      const el = document.querySelector(selector);
      if (!el) return;

      gsap.fromTo(el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: i * 0.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
            once: true
          }
        }
      );
    });
  },

  // --- Refresh ScrollTrigger after dynamic content ---
  refresh() {
    if (window.ScrollTrigger) {
      ScrollTrigger.refresh();
    }
  }
};

window.Animations = Animations;
