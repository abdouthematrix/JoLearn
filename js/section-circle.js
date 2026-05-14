// ============================================================
//  JoLearn — CIRCLE Section  (i18n)
// ============================================================

const CircleSection = (() => {

  const ROUNDS = 8;
  let rounds   = [];
  let answered = false;

  function buildRounds() {
    const s = Game.subject;

    if (s === 'english') {
      return GameData.shuffle(GameData.englishLetters).slice(0, ROUNDS).map(correct => {
        const wrong   = GameData.shuffle(GameData.englishLetters.filter(l=>l!==correct)).slice(0,3);
        const choices = GameData.shuffle([correct,...wrong]);
        return {
          question:      GameData.englishWordEmoji[GameData.englishLetterWordDatabase[correct]],
          questionLabel: GameData.englishLetterWordDatabase[correct],
          correct,
          choices: choices.map(l=>({ label:l, isCorrect:l===correct })),
          playAudio: () => AudioManager.playEnglishLetter(correct),
          isArabic: false, isMath: false
        };
      });
    }

    if (s === 'arabic') {
      return GameData.shuffle(GameData.arabicLetters).slice(0, ROUNDS).map(correct => {
        const wrong   = GameData.shuffle(GameData.arabicLetters.filter(l=>l!==correct)).slice(0,3);
        const choices = GameData.shuffle([correct,...wrong]);
        const name  = GameData.arabicLettersMap[correct];
        const word  = GameData.arabicLetterWordDatabase[correct[0]] || '';
        const emoji = GameData.arabicWordEmoji[word] || '📦';
        return {
          question: emoji, questionLabel: word, correct,
          choices: choices.map(l=>({ label:l, isCorrect:l===correct })),
          playAudio: () => AudioManager.playArabicLetter(name),
          isArabic: true, isMath: false
        };
      });
    }

    return GameData.shuffle(GameData.numbers).slice(0, ROUNDS).map(correct => {
      const wrong   = GameData.shuffle(GameData.numbers.filter(n=>n!==correct)).slice(0,3);
      const choices = GameData.shuffle([correct,...wrong]);
      return {
        question: GameData.numberEmojiDatabase[correct],
        questionLabel: GameData.numberWords[correct], correct,
        choices: choices.map(n=>({ label:String(n), isCorrect:n===correct })),
        playAudio: () => AudioManager.playNumber(correct),
        isArabic: false, isMath: true
      };
    });
  }

  function render(idx) {
    const round = rounds[idx];
    const total = rounds.length;
    answered    = false;

    const hint = round.isMath ? I18n.t('whichNumber') : I18n.t('whichLetter');

    Game.render(`
      <div class="screen circle-screen">
        ${Game.toolbar(`Game.selectSubject('${Game.subject}')`)}

        <div class="top-bar animate-in">
          <div class="progress-pill">${idx+1} / ${total}</div>
          <div class="score-pill">⭐ ${Game.score}</div>
        </div>

        <div class="circle-question animate-in" onclick="circlePlayAudio()">
          <div class="circle-emoji">${round.question}</div>
          <div class="circle-word ${round.isArabic?'arabic-font':''}">${round.questionLabel}</div>
          <div class="circle-hint">${hint}</div>
        </div>

        <div class="circle-choices animate-in">
          ${round.choices.map((c,i)=>`
            <button class="choice-btn ${round.isArabic?'arabic-font':''} ${round.isMath?'math-font':''} animate-in"
              style="animation-delay:${80+i*80}ms"
              onclick="circleAnswer(this, ${c.isCorrect})">
              ${c.label}
            </button>
          `).join('')}
        </div>
      </div>
    `);

    setTimeout(() => round.playAudio(), 400);
  }

  window.circlePlayAudio = () => {
    AudioManager.click();
    rounds[Game.index].playAudio();
  };

  window.circleAnswer = (btn, isCorrect) => {
    if (answered) return;
    answered = true;

    if (isCorrect) {
      AudioManager.correct();
      btn.classList.add('choice-correct');
      Game.score = Game.score + 1;
      spawnConfetti(btn);
    } else {
      AudioManager.incorrect();
      btn.classList.add('choice-wrong');
      // highlight the correct one
      document.querySelectorAll('.choice-btn').forEach((b, i) => {
        if (b !== btn && rounds[Game.index].choices[i]?.isCorrect) {
          b.classList.add('choice-correct');
        }
      });
    }

    setTimeout(() => {
      const next = Game.index + 1;
      if (next >= rounds.length) {
        Game.showComplete(Game.score, rounds.length);
      } else {
        Game.index = next;
        render(next);
      }
    }, 1200);
  };

  function spawnConfetti(anchor) {
    const rect = anchor.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const colors = ['#FF6B6B','#FFD93D','#6BCB77','#4D96FF','#FF9F43','#A29BFE'];
    for (let i = 0; i < 18; i++) {
      const el = document.createElement('div');
      el.className = 'confetti-particle';
      el.style.cssText = `left:${cx}px;top:${cy}px;background:${colors[i%colors.length]};
        --dx:${(Math.random()-.5)*200}px;--dy:${-(Math.random()*180+60)}px;`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 900);
    }
  }

  function start() {
    rounds = buildRounds();
    Game.score = 0;
    Game.index = 0;
    render(0);
  }

  function rerender() { render(Game.index); }

  return { start, rerender };
})();
