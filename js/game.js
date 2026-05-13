// ============================================================
//  JoLearn — Game Engine / Screen Router
// ============================================================

const Game = (() => {
  // State
  let currentSubject = null; // 'english' | 'arabic' | 'math'
  let currentSection = null; // 'read' | 'circle' | 'match'
  let currentIndex   = 0;
  let score          = 0;
  let sessionItems   = [];

  const root = document.getElementById('app');

  // ── Screen rendering ─────────────────────────────────────
  function render(html) {
    root.innerHTML = html;
    // Animate in
    root.querySelectorAll('.animate-in').forEach((el, i) => {
      el.style.animationDelay = `${i * 60}ms`;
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
        <div class="menu-header animate-in">
          <div class="logo-emoji">🎓</div>
          <h1 class="logo-title">JoLearn</h1>
          <p class="logo-sub">Learn • Play • Grow</p>
        </div>
        <div class="subject-cards">
          <button class="subject-card english-card animate-in" onclick="Game.selectSubject('english')">
            <span class="card-emoji">🔤</span>
            <span class="card-label">English</span>
            <span class="card-sublabel">ABC</span>
          </button>
          <button class="subject-card arabic-card animate-in" onclick="Game.selectSubject('arabic')">
            <span class="card-emoji">📖</span>
            <span class="card-label card-label-ar">عربي</span>
            <span class="card-sublabel card-sublabel-ar">أ ب ت</span>
          </button>
          <button class="subject-card math-card animate-in" onclick="Game.selectSubject('math')">
            <span class="card-emoji">🔢</span>
            <span class="card-label">Math</span>
            <span class="card-sublabel">1 2 3</span>
          </button>
        </div>
        <div class="menu-footer animate-in">⭐ Let's learn today! ⭐</div>
      </div>
    `);
  }

  // ── Subject Menu ─────────────────────────────────────────
  function selectSubject(subject) {
    AudioManager.click();
    currentSubject = subject;
    const colors = { english:'#4FC3F7', arabic:'#FFB74D', math:'#A5D6A7' };
    const titles  = { english:'🔤 English', arabic:'📖 عربي', math:'🔢 Math' };
    render(`
      <div class="screen subject-screen" style="--subject-color:${colors[subject]}">
        <button class="back-btn animate-in" onclick="Game.showMenu()">← Back</button>
        <div class="subject-header animate-in">
          <h2 class="subject-title">${titles[subject]}</h2>
          <p class="subject-hint">Choose a section!</p>
        </div>
        <div class="section-cards">
          <button class="section-card animate-in" onclick="Game.startSection('read')">
            <span class="section-emoji">📚</span>
            <span class="section-label">Read</span>
          </button>
          <button class="section-card animate-in" onclick="Game.startSection('circle')">
            <span class="section-emoji">🎯</span>
            <span class="section-label">Circle</span>
          </button>
          <button class="section-card animate-in" onclick="Game.startSection('match')">
            <span class="section-emoji">🔗</span>
            <span class="section-label">Match</span>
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
    render(`
      <div class="screen complete-screen">
        <div class="complete-burst"></div>
        <div class="complete-emoji animate-in">🎉</div>
        <h2 class="complete-title animate-in">Well Done!</h2>
        <div class="complete-stars animate-in">${stars}</div>
        <p class="complete-score animate-in">Score: ${totalScore} / ${total}</p>
        <div class="complete-btns animate-in">
          <button class="btn-play-again" onclick="Game.startSection('${currentSection}')">Play Again</button>
          <button class="btn-menu" onclick="Game.showMenu()">Menu 🏠</button>
        </div>
      </div>
    `);
  }

  // ── Expose ────────────────────────────────────────────────
  return { showMenu, selectSubject, startSection, showComplete,
    get subject()  { return currentSubject; },
    get section()  { return currentSection; },
    get index()    { return currentIndex; },
    set index(v)   { currentIndex = v; },
    get score()    { return score; },
    set score(v)   { score = v; },
    get items()    { return sessionItems; },
    set items(v)   { sessionItems = v; },
    render
  };
})();
