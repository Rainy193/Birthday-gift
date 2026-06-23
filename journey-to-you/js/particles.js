// ========================================
// TASYA JOURNEY — Particles Configuration
// tsParticles setups: stars, confetti, floating
// ========================================

const ParticlesManager = {
  // Star particles for Scene 1 (Opening) and Scene 12 (Epilogue)
  async initStars(containerId) {
    if (!window.tsParticles) return;
    try {
      await tsParticles.load(containerId, {
        fullScreen: false,
        background: { color: "transparent" },
        particles: {
          number: { value: 80, density: { enable: true, area: 800 } },
          color: { value: ["#ffffff", "#E9C46A", "#F5D7D7"] },
          shape: { type: "circle" },
          opacity: {
            value: { min: 0.2, max: 0.8 },
            animation: { enable: true, speed: 0.5, minimumValue: 0.1, sync: false }
          },
          size: {
            value: { min: 1, max: 3 },
            animation: { enable: true, speed: 1, minimumValue: 0.5, sync: false }
          },
          move: {
            enable: true,
            speed: 0.3,
            direction: "none",
            random: true,
            straight: false,
            outModes: "out"
          },
          twinkle: {
            particles: { enable: true, frequency: 0.03, opacity: 1, color: { value: "#E9C46A" } }
          }
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: "bubble" },
            onClick: { enable: false }
          },
          modes: {
            bubble: { distance: 100, size: 4, duration: 0.4, opacity: 1 }
          }
        },
        detectRetina: true
      });
    } catch (e) {
      console.warn('Stars particles failed to load:', e);
    }
  },

  // Confetti burst for Scene 9 (Birthday Celebration)
  async initConfetti(containerId) {
    if (!window.tsParticles) return;
    try {
      const container = await tsParticles.load(containerId, {
        fullScreen: false,
        background: { color: "transparent" },
        particles: {
          number: { value: 0 },
          color: {
            value: ["#E9C46A", "#F5D7D7", "#D8A7A7", "#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff78ae"]
          },
          shape: {
            type: ["circle", "square"],
          },
          opacity: {
            value: { min: 0.6, max: 1 },
            animation: { enable: true, speed: 0.5, minimumValue: 0, sync: false, destroy: "min" }
          },
          size: {
            value: { min: 3, max: 8 },
          },
          move: {
            enable: true,
            speed: { min: 8, max: 18 },
            direction: "none",
            gravity: { enable: true, acceleration: 4 },
            outModes: { default: "destroy", top: "none" },
            straight: false
          },
          rotate: {
            value: { min: 0, max: 360 },
            direction: "random",
            animation: { enable: true, speed: 30 }
          },
          tilt: {
            direction: "random",
            enable: true,
            value: { min: 0, max: 360 },
            animation: { enable: true, speed: 30 }
          },
          wobble: {
            distance: 20,
            enable: true,
            speed: { min: -10, max: 10 }
          },
          life: {
            duration: { sync: false, value: 3 },
            count: 1
          }
        },
        emitters: [
          {
            direction: "top",
            position: { x: 50, y: 100 },
            rate: { delay: 0.05, quantity: 10 },
            size: { width: 100, height: 0 },
            life: { duration: 0.3, count: 3 }
          }
        ],
        detectRetina: true
      });
      
      // Auto-stop confetti emitter after a few seconds
      setTimeout(() => {
        if (container) {
          const emitters = container.plugins.get("emitters");
          if (emitters) {
            emitters.array.forEach(e => e.pause());
          }
        }
      }, 4000);
      
      return container;
    } catch (e) {
      console.warn('Confetti particles failed to load:', e);
    }
  },

  // Floating particles for Scene 4 (Secrets)
  async initFloating(containerId) {
    if (!window.tsParticles) return;
    try {
      await tsParticles.load(containerId, {
        fullScreen: false,
        background: { color: "transparent" },
        particles: {
          number: { value: 30, density: { enable: true, area: 800 } },
          color: { value: ["#E9C46A", "#F5D7D7", "#ffffff"] },
          shape: { type: "circle" },
          opacity: {
            value: { min: 0.05, max: 0.25 },
            animation: { enable: true, speed: 0.3, minimumValue: 0.03, sync: false }
          },
          size: {
            value: { min: 2, max: 6 },
            animation: { enable: true, speed: 1, minimumValue: 1, sync: false }
          },
          move: {
            enable: true,
            speed: 0.4,
            direction: "top",
            random: true,
            straight: false,
            outModes: "out"
          }
        },
        detectRetina: true
      });
    } catch (e) {
      console.warn('Floating particles failed to load:', e);
    }
  },

  // Destroy all particles in a container
  destroy(containerId) {
    const container = tsParticles.domItem(
      document.getElementById(containerId)
    );
    if (container) container.destroy();
  }
};

// Export for use in main.js
window.ParticlesManager = ParticlesManager;
