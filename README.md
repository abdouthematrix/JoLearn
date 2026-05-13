# JoLearn 🎓 — Bilingual AR/EN Educational Game

A toddler-friendly bilingual (Arabic/English) educational web app that teaches:
- **English** — Letters A–Z with words and emojis
- **Arabic**  — Letters أ–ي with words and emojis  
- **Math**    — Numbers 1–10 with star visuals

## Sections (per subject)
| Section | Description |
|---------|-------------|
| 📚 Read   | Browse all letters/numbers one by one. Tap to hear the sound. |
| 🎯 Circle | Tap the correct letter that matches the shown picture. |
| 🔗 Match  | Connect letters on the left to their matching pictures on the right. |

## Project Structure
```
JoLearn/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js           — All game data (letters, words, emojis, numbers)
│   ├── audio.js          — Audio manager (file loading + Web Audio synth fallback)
│   ├── game.js           — Screen router, state manager
│   ├── section-read.js   — READ section logic
│   ├── section-circle.js — CIRCLE section logic
│   ├── section-match.js  — MATCH section logic
│   └── sections.js       — Section namespace aggregator
└── Audio/
    ├── Arabic/Letters/   — alif.wav, ba.wav, ta.wav … (28 files)
    ├── English/Letters/  — A.wav, B.wav … Z.wav (26 files)
    ├── Math/Numbers/     — number_0.wav … number_10.wav (11 files)
    └── SFX/              — click.wav, correct.wav, incorrect.wav, complete.wav
```

## Audio Files
The `Audio/` folder contains **placeholder empty .wav files**.  
Replace them with your real recordings following the exact path/filename convention above.

If audio files are missing or empty, the game automatically falls back to  
**Web Audio API synth tones** (beeps) so gameplay is never broken.

## Fonts
- **English / Numbers** — Fredoka One (Google Fonts, loaded via CDN)
- **Arabic** — Cairo (Google Fonts, loaded via CDN)
- **Emoji** — Segoe UI Emoji / Apple Color Emoji (system fonts)

## Running
Simply open `index.html` in a modern browser.  
For local audio loading, serve over a local web server, e.g.:
```bash
npx serve .
# or
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

## Touch & Mouse
All interactions support both **touch** (mobile/tablet) and **mouse** (desktop).  
Double-tap zoom is disabled. Context menu is suppressed.

## Browser Support
Chrome 90+, Safari 14+, Firefox 88+, Edge 90+
