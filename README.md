# JoLearn 🎓 — Bilingual AR/EN Educational PWA

A toddler-friendly bilingual (Arabic/English) educational **Progressive Web App** that
teaches English, Arabic and Math through play — and works **fully offline** once installed.

---

## Subjects & Sections

| Subject  | Read                              | Circle                        | Match                          |
|----------|-----------------------------------|-------------------------------|--------------------------------|
| English  | Browse A–Z with word + emoji      | Tap correct letter for emoji  | Connect letters to pictures    |
| Arabic   | Browse أ–ي with word + emoji      | Tap correct letter for emoji  | Connect letters to pictures    |
| Math     | Browse 1–10 with star visuals     | Tap correct digit for stars   | Connect numbers to star groups |

---

## Project Structure

```
JoLearn/
├── index.html              ← App entry point + PWA controller
├── manifest.json           ← Web App Manifest
├── sw.js                   ← Service Worker (offline/cache)
├── css/
│   └── style.css
├── js/
│   ├── data.js             ← All game data (letters, words, emojis)
│   ├── audio.js            ← Audio manager + Web Audio synth fallback
│   ├── game.js             ← Screen router + shared state
│   ├── section-read.js
│   ├── section-circle.js
│   ├── section-match.js
│   └── sections.js
├── icons/
│   ├── icon-72x72.png
│   ├── icon-96x96.png
│   ├── icon-128x128.png
│   ├── icon-144x144.png
│   ├── icon-152x152.png
│   ├── icon-192x192.png
│   ├── icon-384x384.png
│   └── icon-512x512.png
└── Audio/
    ├── Arabic/Letters/     ← alif.wav … ya.wav  (28 files)
    ├── English/Letters/    ← A.wav … Z.wav       (26 files)
    ├── Math/Numbers/       ← number_0.wav … number_10.wav
    └── SFX/                ← click / correct / incorrect / complete
```

---

## PWA Features

### Service Worker (`sw.js`)
| Asset type          | Strategy                  | Offline behaviour            |
|---------------------|---------------------------|------------------------------|
| App shell (HTML/CSS/JS) | **Cache First**       | Served from cache instantly  |
| Icons / manifest    | **Cache First**           | Served from cache            |
| Audio `.wav` files  | **Cache First**           | Silent empty response → game uses synth beeps |
| Google Fonts        | **Stale-While-Revalidate**| Served from font cache       |
| Everything else     | **Network First**         | Cache fallback               |

- Precaches the **entire app shell + all audio** on first visit
- Detects new versions → shows **"Update" toast** without disrupting gameplay
- Old caches cleaned up automatically on activate
- `SKIP_WAITING` message supported for instant activation

### `manifest.json`
- `display: standalone` — no browser chrome when installed
- `orientation: portrait`
- **3 shortcuts** — jump directly to English / Arabic / Math from home screen long-press
- Full icon set: 72 → 512 px, `purpose: any maskable`

### `index.html` PWA controller
- **Offline banner** — appears instantly when connectivity drops; auto-hides on reconnect
- **Install bottom sheet** — shown after 5 s on first visit (Android/Desktop Chrome)
- **iOS Safari hint** — shown once per session on iPhone/iPad Safari
- **Update toast** — non-intrusive; child can keep playing, parent taps "Reload" when ready
- **Deep-link shortcuts** — `?subject=english|arabic|math` jumps straight into a subject

---

## Audio Files

`Audio/` contains **placeholder empty .wav files** matching the exact paths the game expects.
Replace them with real recordings — the game works immediately after drop-in replacement.

If a file is missing or empty the game falls back to **Web Audio API synth tones** automatically.

---

## Running

Audio requires HTTP (not `file://`). Serve locally with:

```bash
# Node
npx serve JoLearn

# Python
cd JoLearn && python3 -m http.server 8080
```

Then open `http://localhost:8080`.

In Chrome DevTools → Application → Service Workers you can:
- Inspect cache contents
- Simulate offline mode
- Force SW update

---

## Browser Support
Chrome 90+ · Safari 14+ · Firefox 88+ · Edge 90+ · Samsung Internet 14+

iOS install: Safari → Share → Add to Home Screen  
Android install: Chrome → ⋮ menu → Add to Home Screen (or auto-prompt)
