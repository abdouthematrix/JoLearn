// ============================================================
//  JoLearn — MATCH Section  (i18n)
// ============================================================

const MatchSection = (() => {

  const PAIRS = 4;
  let pairs    = [];
  let selected = null;
  let matched  = new Set();

  function buildPairs() {
    const s = Game.subject;
    if (s === 'english') {
      return GameData.shuffle(GameData.englishLetters).slice(0, PAIRS).map(l => ({
        key: l, display: l,
        target: GameData.englishWordEmoji[GameData.englishLetterWordDatabase[l]],
        targetLabel: GameData.englishLetterWordDatabase[l],
        isArabic: false, isMath: false,
        playAudio: () => AudioManager.playEnglishLetter(l)
      }));
    }
    if (s === 'arabic') {
      return GameData.shuffle(GameData.arabicLetters).slice(0, PAIRS).map(l => {
        const name  = GameData.arabicLettersMap[l];
        const word  = GameData.arabicLetterWordDatabase[l[0]] || l;
        const emoji = GameData.arabicWordEmoji[word] || '📦';
        return {
          key: l, display: l, target: emoji, targetLabel: word,
          isArabic: true, isMath: false,
          playAudio: () => AudioManager.playArabicLetter(name)
        };
      });
    }
    return GameData.shuffle(GameData.numbers).slice(0, PAIRS).map(n => ({
      key: String(n), display: String(n),
      target: GameData.numberEmojiDatabase[n],
      targetLabel: GameData.numberWords[n],
      isArabic: false, isMath: true,
      playAudio: () => AudioManager.playNumber(n)
    }));
  }

  function render() {
    matched  = new Set();
    selected = null;

    const isMath = Game.subject === 'math';
    const hint   = isMath ? I18n.t('matchHintMath') : I18n.t('matchHint');
    const rightItems = GameData.shuffle(pairs.map((p,i) => ({ ...p, idx:i })));

    Game.render(`
      <div class="screen match-screen">
        ${Game.toolbar(`Game.selectSubject('${Game.subject}')`)}

        <div class="top-bar animate-in">
          <div class="match-title">${I18n.t('matchTitle')}</div>
          <div class="score-pill">⭐ ${Game.score}</div>
        </div>

        <p class="match-hint animate-in">${hint}</p>

        <div class="match-columns animate-in">
          <div class="match-col left-col">
            ${pairs.map((p,i)=>`
              <button class="match-item left-item ${p.isArabic?'arabic-font':''} ${p.isMath?'math-font':''} animate-in"
                style="animation-delay:${i*70}ms"
                data-side="left" data-idx="${i}"
                onclick="matchTap(this,'left',${i})">
                ${p.display}
              </button>
            `).join('')}
          </div>
          <div class="match-connector-col">
            ${pairs.map((_,i)=>`<div class="connector-line" id="line-${i}"></div>`).join('')}
          </div>
          <div class="match-col right-col">
            ${rightItems.map((p,i)=>`
              <button class="match-item right-item animate-in"
                style="animation-delay:${i*70}ms"
                data-side="right" data-idx="${p.idx}"
                onclick="matchTap(this,'right',${p.idx})">
                <span class="match-emoji">${p.target}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `);
  }

  window.matchTap = (el, side, idx) => {
    if (matched.has(idx)) return;
    AudioManager.click();

    if (!selected) {
      el.classList.add('match-selected');
      selected = { side, idx, el };
      pairs[idx].playAudio();
      return;
    }

    if (selected.side === side) {
      selected.el.classList.remove('match-selected');
      el.classList.add('match-selected');
      selected = { side, idx, el };
      pairs[idx].playAudio();
      return;
    }

    const leftIdx = selected.side === 'left' ? selected.idx : idx;
    const rightIdx= selected.side === 'right'? selected.idx : idx;
    const leftEl  = selected.side === 'left' ? selected.el : el;
    const rightEl = selected.side === 'right'? selected.el : el;

    if (leftIdx === rightIdx) {
      AudioManager.correct();
      leftEl.classList.remove('match-selected');
      leftEl.classList.add('match-matched');
      rightEl.classList.add('match-matched');
      matched.add(leftIdx);
      Game.score = Game.score + 1;
      spawnStars(leftEl);
      selected = null;

      if (matched.size === PAIRS) {
        setTimeout(() => Game.showComplete(Game.score, PAIRS), 800);
      }
    } else {
      AudioManager.incorrect();
      leftEl.classList.add('match-wrong');
      rightEl.classList.add('match-wrong');
      selected.el.classList.remove('match-selected');
      setTimeout(() => {
        leftEl.classList.remove('match-wrong','match-selected');
        rightEl.classList.remove('match-wrong','match-selected');
      }, 600);
      selected = null;
    }
  };

  function spawnStars(anchor) {
    const rect = anchor.getBoundingClientRect();
    const cx = rect.left + rect.width/2;
    const cy = rect.top  + rect.height/2;
    ['⭐','⭐','✨'].forEach((s) => {
      const el = document.createElement('div');
      el.className = 'star-particle';
      el.textContent = s;
      el.style.cssText = `left:${cx}px;top:${cy}px;
        --dx:${(Math.random()-.5)*120}px;--dy:${-(Math.random()*100+40)}px;`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 800);
    });
  }

  function start() {
    pairs = buildPairs();
    Game.score = 0;
    render();
  }

  function rerender() { render(); }

  return { start, rerender };
})();
