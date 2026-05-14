// ============================================================
//  JoLearn — Game Engine / Screen Router  (i18n + theme)
// ============================================================

const Game = (() => {
  let currentSubject = null;
  let currentSection = null;
  let currentIndex   = 0;
  let score          = 0;
  let sessionItems   = [];

  const root = document.getElementById('app');

  // ── Shared toolbar (lang + theme toggles) ────────────────
  function toolbar(backFn) {
    const backHTML = backFn
      ? `<button class="back-btn" onclick="${backFn}">${I18n.t('back')}</button>`
      : `<div></div>`;
    return `
      <div class="global-bar animate-in">
        ${backHTML}
        <div class="global-bar-right">
          <button class="icon-btn theme-btn" onclick="ThemeManager.toggle(); Game._rerender()"
            title="Toggle theme">${ThemeManager.icon()}</button>
          <button class="icon-btn lang-btn" onclick="I18n.toggle(); Game._rerender()"
            title="Switch language">${I18n.t('langBtn')}</button>
        </div>
      </div>`;
  }

  // ── Re-render current screen after lang/theme change ─────
  function _rerender() {
    if (!currentSubject && !currentSection) { showMenu(); return; }
    if (!currentSection) { selectSubject(currentSubject); return; }
    if (currentSection === 'read')   Sections.Read.rerender();
    if (currentSection === 'circle') Sections.Circle.rerender();
    if (currentSection === 'match')  Sections.Match.rerender();
  }

  // ── Render helper ─────────────────────────────────────────
  function render(html) {
    root.innerHTML = html;
    root.querySelectorAll('.animate-in').forEach((el, i) => {
      el.style.animationDelay = `${i * 55}ms`;
    });
  }

  // ── Main Menu ────────────────────────────────────────────
  function showMenu() {
    currentSubject = null;
    currentSection = null;
    currentIndex   = 0;
    score          = 0;

    render(`
      <div class="screen menu-screen">
        <div class="menu-bg-blobs"></div>
        ${toolbar(null)}

        <div class="menu-header animate-in">
          <div class="logo-emoji">🎓</div>
          <h1 class="logo-title">JoLearn</h1>
          <p class="logo-sub">${I18n.t('tagline')}</p>
        </div>

        <div class="subject-cards">
          <button class="subject-card english-card animate-in" onclick="Game.selectSubject('english')">
            <span class="card-emoji">🔤</span>
            <span class="card-label">${I18n.t('english')}</span>
            <span class="card-sublabel">${I18n.t('englishSub')}</span>
          </button>
          <button class="subject-card arabic-card animate-in" onclick="Game.selectSubject('arabic')">
            <span class="card-emoji">📖</span>
            <span class="card-label card-label-ar">${I18n.t('arabic')}</span>
            <span class="card-sublabel card-sublabel-ar">${I18n.t('arabicSub')}</span>
          </button>
          <button class="subject-card math-card animate-in" onclick="Game.selectSubject('math')">
            <span class="card-emoji">🔢</span>
            <span class="card-label">${I18n.t('math')}</span>
            <span class="card-sublabel">${I18n.t('mathSub')}</span>
          </button>
        </div>

        <div class="menu-footer animate-in">${I18n.t('letsLearn')}</div>
      </div>
    `);
  }

  // ── Subject Menu ─────────────────────────────────────────
  function selectSubject(subject) {
    AudioManager.click();
    currentSubject = subject;
    currentSection = null;

    const subjectEmojis = { english:'🔤', arabic:'📖', math:'🔢' };
    const subjectLabels = {
      english: I18n.t('english'),
      arabic:  I18n.t('arabic'),
      math:    I18n.t('math')
    };

    render(`
      <div class="screen subject-screen">
        ${toolbar("Game.showMenu()")}

        <div class="subject-header animate-in">
          <div class="subject-icon">${subjectEmojis[subject]}</div>
          <h2 class="subject-title">${subjectLabels[subject]}</h2>
          <p class="subject-hint">${I18n.t('chooseSection')}</p>
        </div>

        <div class="section-cards">
          <button class="section-card animate-in" onclick="Game.startSection('read')">
            <span class="section-emoji">📚</span>
            <span class="section-label">${I18n.t('read')}</span>
          </button>
          <button class="section-card animate-in" onclick="Game.startSection('circle')">
            <span class="section-emoji">🎯</span>
            <span class="section-label">${I18n.t('circle')}</span>
          </button>
          <button class="section-card animate-in" onclick="Game.startSection('match')">
            <span class="section-emoji">🔗</span>
            <span class="section-label">${I18n.t('match')}</span>
          </button>
        </div>
      </div>
    `);
  }

  // ── Section Router ────────────────────────────────────────
  function startSection(section) {
    AudioManager.click();
    currentSection = section;
    currentIndex   = 0;
    score          = 0;

    if (section === 'read')   Sections.Read.start();
    if (section === 'circle') Sections.Circle.start();
    if (section === 'match')  Sections.Match.start();
  }

  // ── Completion Screen ─────────────────────────────────────
  function showComplete(totalScore, total) {
    AudioManager.complete();
    const stars = totalScore >= total * 0.8 ? '⭐⭐⭐'
                : totalScore >= total * 0.5 ? '⭐⭐' : '⭐';
    const savedSection = currentSection;

    render(`
      <div class="screen complete-screen">
        ${toolbar("Game.showMenu()")}
        <div class="complete-burst"></div>
        <div class="complete-emoji animate-in">🎉</div>
        <h2 class="complete-title animate-in">${I18n.t('wellDone')}</h2>
        <div class="complete-stars animate-in">${stars}</div>
        <p class="complete-score animate-in">${I18n.t('score')}: ${totalScore} / ${total}</p>
        <div class="complete-btns animate-in">
          <button class="btn-play-again" onclick="Game.startSection('${savedSection}')">
            ${I18n.t('playAgain')}
          </button>
          <button class="btn-menu" onclick="Game.showMenu()">
            ${I18n.t('menu')}
          </button>
        </div>
      </div>
    `);
  }

  return {
    showMenu, selectSubject, startSection, showComplete, toolbar, render, _rerender,
    get subject()  { return currentSubject; },
    get section()  { return currentSection; },
    get index()    { return currentIndex; },
    set index(v)   { currentIndex = v; },
    get score()    { return score; },
    set score(v)   { score = v; },
    get items()    { return sessionItems; },
    set items(v)   { sessionItems = v; },
  };
})();
