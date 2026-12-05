/**
 * Main Portfolio Controller
 * Coordinates navigation, scroll-spy, mobile menu, resume verification,
 * email clipboard copy, contact validation + honest mailto fallback, and footer year.
 */
(function () {
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');

    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  function initHeaderScrollAndActiveNav() {
    const header = document.getElementById('site-header');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    function updateHeader() {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 18);
      }
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', matches);
            if (matches) {
              link.setAttribute('aria-current', 'page');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-menu');
    if (!toggleBtn || !drawer) return;

    const closeMenu = (restoreFocus = false) => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.setAttribute('aria-label', 'Open navigation menu');
      document.body.classList.remove('menu-open');
      if (restoreFocus) toggleBtn.focus();
    };

    const openMenu = () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggleBtn.setAttribute('aria-expanded', 'true');
      toggleBtn.setAttribute('aria-label', 'Close navigation menu');
      document.body.classList.add('menu-open');
      const firstLink = drawer.querySelector('a, button');
      if (firstLink) firstLink.focus();
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('is-open');
      if (isOpen) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        event.preventDefault();
        closeMenu(true);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1100 && drawer.classList.contains('is-open')) {
        closeMenu(false);
      }
    });
  }

  async function initResumeIntegration() {
    const profile = window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.profile;
    const resumePath = (profile && profile.resumePath) || 'assets/resume.pdf';
    const viewBtn = document.getElementById('resume-view-btn');
    const downloadBtn = document.getElementById('resume-download-btn');
    const navResumeBtn = document.getElementById('nav-resume-btn');
    const heroResumeBtn = document.getElementById('hero-resume-btn');
    const statusNote = document.getElementById('resume-status-note');

    function setResumeUnavailable(reason) {
      [viewBtn, downloadBtn, heroResumeBtn].forEach((btn) => {
        if (!btn) return;
        btn.setAttribute('aria-disabled', 'true');
        if (btn.tagName === 'BUTTON') {
          btn.disabled = true;
        } else {
          btn.removeAttribute('href');
          btn.removeAttribute('download');
          btn.setAttribute('tabindex', '-1');
        }
        btn.title = reason;
      });

      if (navResumeBtn) {
        navResumeBtn.setAttribute('href', '#resume');
      }

      if (statusNote) {
        statusNote.textContent = reason;
      }
    }

    function setResumeAvailable() {
      if (viewBtn) {
        viewBtn.href = resumePath;
        viewBtn.target = '_blank';
        viewBtn.rel = 'noopener noreferrer';
        viewBtn.removeAttribute('aria-disabled');
        viewBtn.removeAttribute('tabindex');
        viewBtn.title = 'Open resume PDF in a new tab';
      }

      if (downloadBtn) {
        downloadBtn.href = resumePath;
        downloadBtn.setAttribute('download', 'Arman-Alam-Resume.pdf');
        downloadBtn.removeAttribute('aria-disabled');
        downloadBtn.removeAttribute('tabindex');
        downloadBtn.title = 'Download Arman Alam Resume PDF';
      }

      if (heroResumeBtn) {
        heroResumeBtn.href = resumePath;
        heroResumeBtn.setAttribute('download', 'Arman-Alam-Resume.pdf');
        heroResumeBtn.removeAttribute('aria-disabled');
        heroResumeBtn.removeAttribute('tabindex');
      }

      if (statusNote) {
        statusNote.textContent = 'Resume PDF verified at assets/resume.pdf — ready to view or download.';
      }
    }

    if (window.location.protocol === 'file:') {
      setResumeUnavailable(
        'Resume PDF (assets/resume.pdf) is not currently attached in this build. Use the Contact section to request a copy.'
      );
      return;
    }

    try {
      const response = await fetch(resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && (!contentType || contentType.includes('pdf') || contentType.includes('octet-stream'))) {
        setResumeAvailable();
      } else {
        setResumeUnavailable(
          'Resume PDF (assets/resume.pdf) has not been uploaded yet. Direct view/download actions are disabled until the genuine PDF is added.'
        );
      }
    } catch (_) {
      setResumeUnavailable(
        'Resume PDF (assets/resume.pdf) could not be verified. Direct view/download actions are disabled; please request via email.'
      );
    }
  }

  function initCopyEmail() {
    const copyBtns = document.querySelectorAll('[data-copy-email]');
    const profile = window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.profile;
    const email = (profile && profile.email) || 'mdarman92075@gmail.com';

    copyBtns.forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          } else {
            const temp = document.createElement('textarea');
            temp.value = email;
            temp.setAttribute('readonly', '');
            temp.style.position = 'absolute';
            temp.style.left = '-9999px';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
          }
          showToast(`Copied ${email} to clipboard`);
        } catch (_) {
          showToast(`Copy unavailable — email: ${email}`);
        }
      });
    });
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    const feedback = document.getElementById('form-feedback');

    const profile = window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.profile;
    const recipientEmail = (profile && profile.email) || 'mdarman92075@gmail.com';

    function setFieldError(input, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = message;
      } else {
        input.removeAttribute('aria-invalid');
        if (errorEl) errorEl.textContent = '';
      }
    }

    function validateField(input) {
      const value = input.value.trim();
      switch (input.id) {
        case 'contact-name':
          if (value.length < 2) {
            setFieldError(input, 'error-name', 'Please enter your full name (at least 2 characters).');
            return false;
          }
          setFieldError(input, 'error-name', '');
          return true;

        case 'contact-email': {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!emailPattern.test(value)) {
            setFieldError(input, 'error-email', 'Please enter a valid email address.');
            return false;
          }
          setFieldError(input, 'error-email', '');
          return true;
        }

        case 'contact-subject':
          if (value.length < 3) {
            setFieldError(input, 'error-subject', 'Please include a short subject (at least 3 characters).');
            return false;
          }
          setFieldError(input, 'error-subject', '');
          return true;

        case 'contact-message':
          if (value.length < 10) {
            setFieldError(input, 'error-message', 'Please write a message of at least 10 characters.');
            return false;
          }
          setFieldError(input, 'error-message', '');
          return true;

        default:
          return true;
      }
    }

    [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateField(input);
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const validName = validateField(nameInput);
      const validEmail = validateField(emailInput);
      const validSubject = validateField(subjectInput);
      const validMessage = validateField(messageInput);

      if (!validName || !validEmail || !validSubject || !validMessage) {
        feedback.hidden = false;
        feedback.className = 'form-feedback is-error';
        feedback.textContent = 'Please fix the highlighted fields above before opening your email client.';
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const subjectText = encodeURIComponent(`[Portfolio] ${subjectInput.value.trim()}`);
      const bodyText = encodeURIComponent(
        `From: ${nameInput.value.trim()} (${emailInput.value.trim()})\n\n${messageInput.value.trim()}`
      );
      const mailtoHref = `mailto:${recipientEmail}?subject=${subjectText}&body=${bodyText}`;

      feedback.hidden = false;
      feedback.className = 'form-feedback is-info';
      feedback.textContent =
        `Validation passed. Because this static site has no backend server configured, your default email client is opening to send directly to ${recipientEmail}.`;

      window.location.href = mailtoHref;
    });
  }

  function initFooterAndBackToTop() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        const reduced =
          window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (window.PortfolioTheme) window.PortfolioTheme.init();
    if (window.PortfolioProjects) window.PortfolioProjects.init();
    initHeaderScrollAndActiveNav();
    initMobileMenu();
    initResumeIntegration();
    initCopyEmail();
    initContactForm();
    initFooterAndBackToTop();
    if (window.PortfolioAnimations) window.PortfolioAnimations.init();
  });
})();
