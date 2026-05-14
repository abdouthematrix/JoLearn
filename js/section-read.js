// ============================================================
//  JoLearn — READ Section  (i18n)
// ============================================================

const ReadSection = (() => {

  function buildItems() {
    const s = Game.subject;
    if (s === 'english') {
      return GameData.englishLetters.map(letter => ({
        key: letter,
        word: GameData.englishLetterWordDatabase[letter],
        emoji: GameData.englishWordEmoji[GameData.englishLetterWordDatabase[letter]] || '📦',
        playAudio: () => AudioManager.playEnglishLetter(letter)
      }));
    }
    if (s === 'arabic') {
      return GameData.arabicLetters.map(letter => {
        const name  = GameData.arabicLettersMap[letter];
        const word  = GameData.arabicLetterWordDatabase[letter] || '';
        const emoji = GameData.arabicWordEmoji[word] || '📦';
        return { key: letter, word, emoji, playAudio: () => AudioManager.playArabicLetter(name) };
      });
    }
    return GameData.numbers.map(n => ({
      key: String(n),
      word: GameData.numberWords[n],
      emoji: GameData.numberEmojiDatabase[n],
      playAudio: () => AudioManager.playNumber(n)
    }));
  }

  function render(idx) {
    const items = Game.items;
    const item  = items[idx];
    const total = items.length;
    const isAr  = Game.subject === 'arabic';
    const isMath = Game.subject === 'math';
    const backDir = I18n.isRTL() ? '▶' : '◀';
    const fwdDir  = I18n.isRTL() ? '◀' : '▶';

    Game.render(`
      <div class="screen read-screen">
        ${Game.toolbar(`Game.selectSubject('${Game.subject}')`)}

        <div class="top-bar animate-in">
          <div class="progress-pill">${idx+1} / ${total}</div>
        </div>

        <div class="read-card animate-in" onclick="readPlayAudio()">
          <div class="read-letter ${isAr?'arabic-font':''} ${isMath?'math-font':''}">${item.key}</div>
          <div class="read-emoji">${item.emoji}</div>
          <div class="read-word ${isAr?'arabic-font':''}">${item.word}</div>
          <div class="read-tap-hint">${I18n.t('tapToHear')}</div>
        </div>

        <div class="read-nav animate-in">
          <button class="nav-btn" onclick="readGo(${idx-1})" ${idx===0?'disabled':''}>${backDir}</button>
          <button class="nav-btn nav-sound" onclick="readPlayAudio()">🔊</button>
          <button class="nav-btn" onclick="readGo(${idx+1})" ${idx===total-1?'disabled':''}>${fwdDir}</button>
        </div>

        <div class="dot-row animate-in">
          ${items.map((_,i)=>`<span class="dot ${i===idx?'dot-active':''}"></span>`).join('')}
        </div>
      </div>
    `);

    setTimeout(() => item.playAudio(), 300);
  }

  window.readPlayAudio = () => {
    AudioManager.click();
    Game.items[Game.index].playAudio();
  };

  window.readGo = (idx) => {
    if (idx < 0 || idx >= Game.items.length) return;
    AudioManager.click();
    Game.index = idx;
    render(idx);
  };

  function start() {
    Game.items = buildItems();
    Game.index = 0;
    render(0);
  }

  function rerender() { render(Game.index); }

  return { start, rerender };
})();
