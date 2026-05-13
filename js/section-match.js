// ============================================================
//  JoLearn — MATCH Section (connect letters to pictures)
// ============================================================

const MatchSection = (() => {

  const PAIRS = 4; // show 4 pairs at a time
  let pairs = [];
  let selected = null; // { side, index, el }
  let matched = new Set();
  let roundScore = 0;
  let totalRounds = 0;

  function buildPairs() {
    const s = Game.subject;
    if (s === 'english') {
      const letters = GameData.shuffle(GameData.englishLetters).slice(0, PAIRS);
      return letters.map(l => ({
        key: l,
        display: l,
        target: GameData.englishWordEmoji[GameData.englishLetterWordDatabase[l]],
        targetLabel: GameData.englishLetterWordDatabase[l],
        isArabic: false,
        playAudio: () => AudioManager.playEnglishLetter(l)
      }));
    }
    if (s === 'arabic') {
      const letters = GameData.shuffle(GameData.arabicLetters).slice(0, PAIRS);
      return letters.map(l => {
        const name = GameData.arabicLettersMap[l];
        const word = GameData.arabicLetterWordDatabase[l[0]] || l;
        const emoji = GameData.arabicWordEmoji[word] || '📦';
        return {
          key: l, display: l,
          target: emoji, targetLabel: word,
          isArabic: true,
          playAudio: () => AudioManager.playArabicLetter(name)
        };
      });
    }
    // math
    const nums = GameData.shuffle(GameData.numbers).slice(0, PAIRS);
    return nums.map(n => ({
      key: String(n),
      display: String(n),
      target: GameData.numberEmojiDatabase[n],
      targetLabel: GameData.numberWords[n],
      isMath: true,
      playAudio: () => AudioManager.playNumber(n)
    }));
  }

  function render() {
    matched = new Set();
    selected = null;
    roundScore = 0;
    totalRounds = PAIRS;

    const leftItems  = pairs.map((p,i) => ({ ...p, idx: i }));
    const rightItems = GameData.shuffle(pairs.map((p,i) => ({ ...p, idx: i })));

    Game.render(`
      <div class="screen match-screen">
        <div class="top-bar animate-in">
          <button class="back-btn" onclick="Game.selectSubject('${Game.subject}')">← Back</button>
          <div class="match-title">🔗 Match!</div>
          <div class="score-pill">⭐ ${Game.score}</div>
        </div>

        <p class="match-hint animate-in">Tap a letter, then tap its picture!</p>

        <div class="match-columns animate-in">
          <div class="match-col left-col">
            ${leftItems.map((p,i)=>`
              <button class="match-item left-item ${p.isArabic?'arabic-font':''} ${p.isMath?'math-font':''} animate-in"
                style="animation-delay:${i*70}ms"
                data-side="left" data-idx="${p.idx}"
                onclick="matchTap(this,'left',${p.idx})">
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
    if (matched.has(idx) && 
        ((side==='left' && el.classList.contains('match-matched')) ||
         (side==='right' && el.classList.contains('match-matched')))) return;

    AudioManager.click();

    if (!selected) {
      // First tap
      el.classList.add('match-selected');
      selected = { side, idx, el };
      // play audio
      pairs[idx].playAudio();
    } else {
      if (selected.side === side) {
        // Same column — switch selection
        selected.el.classList.remove('match-selected');
        el.classList.add('match-selected');
        selected = { side, idx, el };
        pairs[idx].playAudio();
        return;
      }

      // Cross match
      const leftIdx  = selected.side === 'left' ? selected.idx : idx;
      const rightIdx = selected.side === 'right' ? selected.idx : idx;
      const leftEl   = selected.side === 'left' ? selected.el : el;
      const rightEl  = selected.side === 'right' ? selected.el : el;

      if (leftIdx === rightIdx) {
        // Correct!
        AudioManager.correct();
        leftEl.classList.remove('match-selected');
        leftEl.classList.add('match-matched');
        rightEl.classList.add('match-matched');
        matched.add(leftIdx);
        roundScore++;
        Game.score = Game.score + 1;
        spawnStars(leftEl);
        selected = null;

        if (matched.size === PAIRS) {
          setTimeout(() => Game.showComplete(Game.score, Game.score), 800);
        }
      } else {
        // Wrong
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
    }
  };

  function spawnStars(anchor) {
    const rect = anchor.getBoundingClientRect();
    const cx = rect.left + rect.width/2;
    const cy = rect.top + rect.height/2;
    ['⭐','🌟','✨'].forEach((s,i) => {
      const el = document.createElement('div');
      el.className = 'star-particle';
      el.textContent = s;
      el.style.cssText = `left:${cx}px;top:${cy}px;
        --dx:${(Math.random()-0.5)*120}px;--dy:${-(Math.random()*100+40)}px;`;
      document.body.appendChild(el);
      setTimeout(()=>el.remove(), 800);
    });
  }

  function start() {
    pairs = buildPairs();
    Game.score = 0;
    render();
  }

  return { start };
})();
