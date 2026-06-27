// ============================================================
//  JoLearn — READ Section
// ============================================================
const ReadSection = (() => {
  function buildItems() {
    const s = Game.subject;
    if (s==='english') return GameData.englishLetters.map(l => ({
      key:l, word:GameData.englishLetterWordDatabase[l],
      emoji:GameData.englishWordEmoji[GameData.englishLetterWordDatabase[l]]||'📦',
      playAudio:()=>AudioManager.playEnglishLetter(l)
    }));
    if (s==='arabic') return GameData.arabicLetters.map(l => {
      const name=GameData.arabicLettersMap[l];
      const word=GameData.arabicLetterWordDatabase[l]||'';
      return { key:l, word, emoji:GameData.arabicWordEmoji[word]||'📦',
               playAudio:()=>AudioManager.playArabicLetter(name) };
    });
    return GameData.numbers.map(n => ({
      key:String(n), word:GameData.numberWords[n],
      emoji:GameData.numberEmojiDatabase[n],
      playAudio:()=>AudioManager.playNumber(n)
    }));
  }

  function render(idx) {
    const items=Game.items, item=items[idx], total=items.length;
    const isAr=Game.subject==='arabic';
    const back=I18n.isRTL()?'▶':'◀', fwd=I18n.isRTL()?'◀':'▶';
    Game.render(`
      <div class="screen read-screen">
        ${Game.toolbar(`Game.selectSubject('${Game.subject}')`)}
        <div class="top-bar animate-in">
          <div class="progress-pill">${idx+1} / ${total}</div>
        </div>
        <div class="read-card animate-in" onclick="readPlayAudio()">
          <div class="read-letter ${isAr?'arabic-font':''}">${item.key}</div>
          <div class="read-emoji">${item.emoji}</div>
          <div class="read-word ${isAr?'arabic-font':''}">${item.word}</div>
          <div class="read-tap-hint">${I18n.t('tapToHear')}</div>
        </div>
        <div class="read-nav animate-in">
          <button class="nav-btn" onclick="readGo(${idx-1})" ${idx===0?'disabled':''}>${back}</button>
          <button class="nav-btn nav-sound" onclick="readPlayAudio()">🔊</button>
          <button class="nav-btn" onclick="readGo(${idx+1})" ${idx===total-1?'disabled':''}>${fwd}</button>
        </div>
        <div class="dot-row animate-in">
          ${items.map((_,i)=>`<span class="dot ${i===idx?'dot-active':''}"></span>`).join('')}
        </div>
      </div>`);
    setTimeout(()=>item.playAudio(), 300);
  }

  window.readPlayAudio = () => { AudioManager.click(); Game.items[Game.index].playAudio(); };
  window.readGo = idx => {
    if (idx<0||idx>=Game.items.length) return;
    AudioManager.click(); Game.index=idx; render(idx);
  };

  function start()    { Game.items=buildItems(); Game.index=0; render(0); }
  function rerender() { render(Game.index); }
  return { start, rerender };
})();
