/**
 * Scroll Reveals, Progress Bar, Subtle Parallax & Desktop Magnetic Hover
 * Strictly respects prefers-reduced-motion.
 */
(function () {
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function isFinePointerDesktop() {
    return (
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      window.innerWidth >= 1024
    );
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initScrollEffects() {
    const progressBar = document.getElementById('scroll-progress-bar');
    const parallaxImgs = () => Array.from(document.querySelectorAll('.project-parallax-img'));
    let ticking = false;

    function updateOnScroll() {
      ticking = false;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);

      if (progressBar) {
        const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }

      if (!prefersReducedMotion() && window.innerWidth >= 960) {
        const vh = window.innerHeight;
        parallaxImgs().forEach((img) => {
          const rect = img.getBoundingClientRect();
          if (rect.bottom < 0 || rect.top > vh) return;
          const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
          const shiftY = Math.max(-10, Math.min(10, centerOffset * -14));
          img.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
        });
      }
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );

    updateOnScroll();
  }

  function initDesktopPointerEffects() {
    if (prefersReducedMotion() || !isFinePointerDesktop()) return;

    // Hero subtle ambient spotlight + SVG architectural frame response
    const hero = document.querySelector('.hero');
    const monogramSvg = document.querySelector('.hero-monogram-svg');
    if (hero) {
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        const xPct = ((event.clientX - rect.left) / rect.width) * 100;
        const yPct = ((event.clientY - rect.top) / rect.height) * 100;
        hero.style.setProperty('--mouse-x', `${xPct.toFixed(1)}%`);
        hero.style.setProperty('--mouse-y', `${yPct.toFixed(1)}%`);

        if (monogramSvg) {
          const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
          const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
          monogramSvg.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }
      });

      hero.addEventListener('pointerleave', () => {
        if (monogramSvg) {
          monogramSvg.style.transform = 'translate3d(0, 0, 0)';
        }
      });
    }

    // Subtle magnetic button pull on desktop
    document.querySelectorAll('.magnetic-target').forEach((el) => {
      el.addEventListener('pointermove', (event) => {
        const rect = el.getBoundingClientRect();
        const offsetX = (event.clientX - (rect.left + rect.width / 2)) * 0.14;
        const offsetY = (event.clientY - (rect.top + rect.height / 2)) * 0.14;
        el.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
      });

      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });
  }

  window.PortfolioAnimations = {
    init() {
      initScrollReveal();
      initScrollEffects();
      initDesktopPointerEffects();
    }
  };
})();
