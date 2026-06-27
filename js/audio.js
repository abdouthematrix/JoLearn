// ============================================================
//  JoLearn — Audio Manager
// ============================================================
const AudioManager = (() => {
  const ctx   = new (window.AudioContext || window.webkitAudioContext)();
  const cache = {};
  function unlock() { if (ctx.state==='suspended') ctx.resume(); }
  document.addEventListener('pointerdown', unlock, { once:true });

  async function load(src) {
    if (cache[src]) return cache[src];
    try {
      const r = await fetch(src);
      if (!r.ok) throw new Error('not found');
      const buf = await r.arrayBuffer();
      if (buf.byteLength < 44) throw new Error('empty');
      const decoded = await ctx.decodeAudioData(buf);
      cache[src] = decoded;
      return decoded;
    } catch { return null; }
  }

  async function play(src) {
    unlock();
    const buf = await load(src);
    if (!buf) return;
    const s = ctx.createBufferSource();
    s.buffer = buf; s.connect(ctx.destination); s.start();
  }

  function playEnglishLetter(letter) { play(`Audio/English/Letters/${letter.toUpperCase()}.wav`); }
  function playArabicLetter(name)    { play(`Audio/Arabic/Letters/${name}.wav`); }
  function playNumber(n)             { play(`Audio/Math/Numbers/number_${n}.wav`); }
  function playSFX(name)             { play(`Audio/SFX/${name}.wav`); }

  /* ── Synth fallback ─ */
  function beep(freq=440, dur=0.15, type='sine') {
    unlock();
    const osc=ctx.createOscillator(), g=ctx.createGain();
    osc.type=type; osc.frequency.value=freq;
    g.gain.setValueAtTime(0.25,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime+dur);
  }
  function correct()   { beep(660,.12); setTimeout(()=>beep(880,.15),120); }
  function incorrect() { beep(220,.25,'sawtooth'); }
  function click()     { beep(500,.07,'square'); }
  function complete()  { [523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.18),i*120)); }

  return { play, playEnglishLetter, playArabicLetter, playNumber, playSFX,
           correct, incorrect, click, complete };
})();
