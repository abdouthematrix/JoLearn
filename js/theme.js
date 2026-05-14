// ============================================================
//  JoLearn — Theme Manager (dark / light)
// ============================================================

const ThemeManager = (() => {

  const STORAGE_KEY = 'jolearn-theme';

  // Detect initial preference: stored > system
  function getInitial() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  let current = getInitial();

  function apply(theme) {
    current = theme;
    document.documentElement.setAttribute('data-theme', theme);
    // Update meta theme-color for browser chrome
    const themeColor = theme === 'dark' ? '#1A1A2E' : '#FF6B6B';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
    localStorage.setItem(STORAGE_KEY, theme);
  }

  function toggle() {
    apply(current === 'light' ? 'dark' : 'light');
    // Re-render current screen to pick up any inline theme refs
    if (typeof Game !== 'undefined' && Game.section === null) {
      Game.showMenu();
    }
  }

  function getTheme() { return current; }
  function isDark()   { return current === 'dark'; }

  // Icon for toggle button
  function icon() {
    return current === 'dark'
      ? I18n.t('themeLight')   // show sun (switch to light)
      : I18n.t('themeDark');   // show moon (switch to dark)
  }

  // Listen for OS-level changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      apply(e.matches ? 'dark' : 'light');
    }
  });

  // Apply immediately
  apply(current);

  return { toggle, getTheme, isDark, icon, apply };
})();
