// ============================================================
//  JoLearn — Audio Manager
// ============================================================

const AudioManager = (() => {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const cache = {};

  function unlock() {
    if (ctx.state === 'suspended') ctx.resume();
  }
  document.addEventListener('pointerdown', unlock, { once: true });

  async function load(src) {
    if (cache[src]) return cache[src];
    try {
      const r = await fetch(src);
      if (!r.ok) throw new Error('not found');
      const buf = await r.arrayBuffer();
      const decoded = await ctx.decodeAudioData(buf);
      cache[src] = decoded;
      return decoded;
    } catch {
      return null;
    }
  }

  async function play(src) {
    unlock();
    const buf = await load(src);
    if (!buf) return;
    const src_ = ctx.createBufferSource();
    src_.buffer = buf;
    src_.connect(ctx.destination);
    src_.start();
  }

  // ── Helpers to build paths ───────────────────────────────
  function playEnglishLetter(letter) {
    play(`Audio/English/Letters/${letter.toUpperCase()}.wav`);
  }
  function playArabicLetter(name) {
    play(`Audio/Arabic/Letters/${name}.wav`);
  }
  function playNumber(n) {
    play(`Audio/Math/Numbers/number_${n}.wav`);
  }
  function playSFX(name) {
    play(`Audio/SFX/${name}.wav`);
  }

  // ── Synth fallback (Web Audio beeps) ────────────────────
  function synthBeep(freq = 440, dur = 0.15, type = 'sine') {
    unlock();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.25, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + dur);
  }

  function correct()   { synthBeep(660, 0.12); setTimeout(() => synthBeep(880, 0.15), 120); }
  function incorrect() { synthBeep(220, 0.25, 'sawtooth'); }
  function click()     { synthBeep(500, 0.07, 'square'); }
  function complete()  {
    [523,659,784,1047].forEach((f,i) => setTimeout(() => synthBeep(f,0.18),i*120));
  }

  return { play, playEnglishLetter, playArabicLetter, playNumber, playSFX,
           correct, incorrect, click, complete };
})();
