// ============================================================
//  JoLearn — MATCH Section
// ============================================================
const MatchSection = (() => {
  const PAIRS=4; let pairs=[], selected=null, matched=new Set();

  function buildPairs() {
    const s=Game.subject;
    if (s==='english') return GameData.shuffle(GameData.englishLetters).slice(0,PAIRS).map(l=>({
      key:l, display:l,
      target:GameData.englishWordEmoji[GameData.englishLetterWordDatabase[l]],
      targetLabel:GameData.englishLetterWordDatabase[l],
      isArabic:false, playAudio:()=>AudioManager.playEnglishLetter(l)
    }));
    if (s==='arabic') return GameData.shuffle(GameData.arabicLetters).slice(0,PAIRS).map(l=>{
      const name=GameData.arabicLettersMap[l];
      const word=GameData.arabicLetterWordDatabase[l]||l;
      return { key:l, display:l, target:GameData.arabicWordEmoji[word]||'📦',
               targetLabel:word, isArabic:true, playAudio:()=>AudioManager.playArabicLetter(name) };
    });
    return GameData.shuffle(GameData.numbers).slice(0,PAIRS).map(n=>({
      key:String(n), display:String(n), target:GameData.numberEmojiDatabase[n],
      targetLabel:GameData.numberWords[n], isArabic:false,
      playAudio:()=>AudioManager.playNumber(n)
    }));
  }

  function render() {
    matched=new Set(); selected=null;
    const isMath=Game.subject==='math';
    const hint=isMath?I18n.t('matchHintMath'):I18n.t('matchHint');
    const right=GameData.shuffle(pairs.map((p,i)=>({...p,idx:i})));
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
              <button class="match-item left-item ${p.isArabic?'arabic-font':''} animate-in"
                style="animation-delay:${i*70}ms"
                data-idx="${i}" onclick="matchTap(this,'left',${i})">${p.display}</button>
            `).join('')}
          </div>
          <div class="match-connector-col">
            ${pairs.map((_,i)=>`<div class="connector-line" id="line-${i}"></div>`).join('')}
          </div>
          <div class="match-col right-col">
            ${right.map((p,i)=>`
              <button class="match-item right-item animate-in"
                style="animation-delay:${i*70}ms"
                data-idx="${p.idx}" onclick="matchTap(this,'right',${p.idx})">
                <span class="match-emoji">${p.target}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>`);
  }

  window.matchTap = (el, side, idx) => {
    if (matched.has(idx)) return;
    AudioManager.click();
    if (!selected) { el.classList.add('match-selected'); selected={side,idx,el}; pairs[idx].playAudio(); return; }
    if (selected.side===side) {
      selected.el.classList.remove('match-selected'); el.classList.add('match-selected');
      selected={side,idx,el}; pairs[idx].playAudio(); return;
    }
    const li=selected.side==='left'?selected.idx:idx, ri=selected.side==='right'?selected.idx:idx;
    const le=selected.side==='left'?selected.el:el,   re=selected.side==='right'?selected.el:el;
    if (li===ri) {
      AudioManager.correct();
      le.classList.remove('match-selected'); le.classList.add('match-matched'); re.classList.add('match-matched');
      matched.add(li); Game.score=Game.score+1; spawnStars(le); selected=null;
      if (matched.size===PAIRS) setTimeout(()=>Game.showComplete(Game.score,PAIRS),800);
    } else {
      AudioManager.incorrect();
      le.classList.add('match-wrong'); re.classList.add('match-wrong');
      selected.el.classList.remove('match-selected');
      setTimeout(()=>{ le.classList.remove('match-wrong','match-selected'); re.classList.remove('match-wrong','match-selected'); },600);
      selected=null;
    }
  };

  function spawnStars(anchor) {
    const r=anchor.getBoundingClientRect();
    const cx=r.left+r.width/2, cy=r.top+r.height/2;
    ['⭐','🌟','✨'].forEach(s=>{
      const el=document.createElement('div'); el.className='star-particle'; el.textContent=s;
      el.style.cssText=`left:${cx}px;top:${cy}px;--dx:${(Math.random()-.5)*120}px;--dy:${-(Math.random()*100+40)}px;`;
      document.body.appendChild(el); setTimeout(()=>el.remove(),800);
    });
  }

  function start()    { pairs=buildPairs(); Game.score=0; render(); }
  function rerender() { render(); }
  return { start, rerender };
})();
