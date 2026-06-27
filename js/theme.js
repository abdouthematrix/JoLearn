// ============================================================
//  JoLearn — Theme Manager (dark / light)
// ============================================================
const ThemeManager = (() => {
  const KEY = 'jolearn-theme';
  function getInitial() {
    return localStorage.getItem(KEY) ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  let current = getInitial();
  function apply(theme) {
    current = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const color = theme==='dark' ? '#1A1A2E' : '#FF6B6B';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color);
    localStorage.setItem(KEY, theme);
  }
  function toggle() {
    apply(current==='light'?'dark':'light');
    if (typeof Game !== 'undefined' && !Game.section) Game.showMenu();
  }
  function icon() { return current==='dark' ? I18n.t('themeLight') : I18n.t('themeDark'); }
  function isDark() { return current==='dark'; }
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem(KEY)) apply(e.matches?'dark':'light');
  });
  apply(current);
  return { toggle, icon, isDark, apply, getTheme:()=>current };
})();
