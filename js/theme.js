/**
 * Theme Management (Dark Default + Intentional Light Mode)
 * Persists user preference in localStorage under 'aa_portfolio_theme'.
 */
(function () {
  const STORAGE_KEY = 'aa_portfolio_theme';
  const DARK_BG = '#08090B';
  const LIGHT_BG = '#F6F5F1';

  function getSavedTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch (_) {
      // Ignore storage restrictions in private browsing modes.
    }
    return 'dark';
  }

  function applyTheme(theme) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', resolved === 'light' ? LIGHT_BG : DARK_BG);
    }

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      const isLight = resolved === 'light';
      toggleBtn.setAttribute('aria-pressed', String(isLight));
      toggleBtn.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark theme' : 'Switch to light theme'
      );
      toggleBtn.dataset.themeState = resolved;

      const sunIcon = toggleBtn.querySelector('[data-icon="sun"]');
      const moonIcon = toggleBtn.querySelector('[data-icon="moon"]');
      if (sunIcon && moonIcon) {
        sunIcon.hidden = !isLight;
        moonIcon.hidden = isLight;
      }
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) {
      // Ignore storage errors cleanly.
    }
  }

  function initThemeToggle() {
    applyTheme(getSavedTheme());

    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      saveTheme(next);
    });
  }

  window.PortfolioTheme = {
    init: initThemeToggle,
    apply: applyTheme,
    get: getSavedTheme
  };
})();
