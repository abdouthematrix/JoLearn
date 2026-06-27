# JoLearn 🎓 — Bilingual AR/EN Educational PWA

## Font System

| Role | Font | Where used |
|---|---|---|
| English letters, words, numbers, UI labels (EN) | **AlphaFridgeMagnets** | `--font-en` |
| Arabic letters, words, UI labels (AR) | **Cairo** | `--font-ar` |
| All emoji and icon glyphs | **Segoe UI Emoji / Apple Color Emoji** | `--font-emoji` |

AlphaFridgeMagnets loads from `fonts.cdnfonts.com` (CDN) with local files in `/fonts/` as the
offline fallback, and `Comic Sans MS / cursive` as the last-resort system fallback.
Cairo loads from Google Fonts. Both are cached by the Service Worker on first visit.

## Structure
```
JoLearn/
├── index.html          ← Entry point, PWA controller, splash
├── manifest.json       ← Web App Manifest
├── sw.js               ← Service Worker (offline cache v3)
├── css/style.css       ← All styles + font @font-face
├── fonts/              ← Drop AlphaFridgeMagnets.woff2/woff/ttf here for offline
├── icons/              ← PWA icons 72→512px
├── js/
│   ├── i18n.js         ← AR/EN string tables + dir toggle
│   ├── theme.js        ← dark/light mode
│   ├── data.js         ← All game data
│   ├── audio.js        ← Audio manager + synth fallback
│   ├── game.js         ← Router + toolbar
│   ├── section-read.js
│   ├── section-circle.js
│   ├── section-match.js
│   └── sections.js
└── Audio/              ← Drop real .wav files here
    ├── Arabic/Letters/
    ├── English/Letters/
    ├── Math/Numbers/
    └── SFX/
```

## Adding AlphaFridgeMagnets locally (for full offline)
1. Download from https://www.fontspace.com/alphafridgemagnets-font-f4610
2. Place `AlphaFridgeMagnets.woff2`, `.woff`, `.ttf` in `fonts/`
3. The `@font-face` in `style.css` will pick them up automatically

## Run
```bash
npx serve JoLearn   # or: cd JoLearn && python3 -m http.server 8080
```
Open http://localhost:8080 — audio requires HTTP, not file://
