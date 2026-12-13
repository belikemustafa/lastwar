# Warzone #1821 — Last War: Survival Command HQ

A fast, mobile-first tactical companion web app built for **Last War: Survival — Server #1821**, featuring live server timers, hero & squad planners, an interactive Desert Storm map designer, 7 resource calculators, and downloadable HD JPEG alliance guides.

- **Live App:** https://lastwar-f24.pages.dev
- **Mirror (GitHub Pages):** https://belikemustafa.github.io/lastwar/

## Features & Highlights

- **Live Server #1821 Clock & Event Tracker**: Real-time Apocalypse Time (`UTC-2`) in the top bar with a tap-to-open modal showing the daily reset countdown (`00:00 ST`) in local time, the 24-hour 6-block Arms Race rotation bar, and the active VS Alliance Duel day.
- **Desert Storm Battle Map Designer**: Interactive 11-node Desert Storm planner supporting `Team A` and `Team B` plans (`localStorage`), editable building assignments, lane/pawn labels, tactics callouts, 3 map themes (*Golden Canyon*, *Night Ops HUD*, *Ember War Room*), and JPEG export.
- **All 31 Heroes & Overlord Gorilla**: Complete roster of **15 UR**, **12 SSR**, and **4 SR** heroes with portraits, roles, skills, gear priorities, Exclusive Weapons, and Season 1–7 buffs, plus a dedicated **Overlord Gorilla** view.
- **Squad Formations, Team Advisor & 5v5 Battle Sim**: Meta and F2P squad formation decks, **My Team Advisor** diagnostics, and an interactive **5v5 + Gorilla Battle Simulator** with presets and custom slot tuning.
- **7 Interactive Calculators + Powerups Simulator**: Dedicated calculators for **Hero Shards (`0★ → 5★`)**, **Gear & Mythic Blueprints**, **Drone Parts**, **EW Shards**, **Hero EXP**, **Overlord Gorilla**, and **Unit X (T10) Research**, alongside a **Powerups Simulator**.
- **Guides, Skill Trees & Seasons 1–7**: Event Shop best-buy matrices, S7 **Engineer** & **War Leader** skill trees, **Survivors & Alliance Hub** math, **Drone & Gear** pip boards, **Tactics Cards & Decorations**, **VS & HQ Level-Up** planner, and **Seasons 1–7** guides.
- **HD JPEG Infographics Vault**: 11 alliance-ready visual guides (8 pro charts + 3 structured SVG-to-JPEG exports) ready to save and share.
- **Light & Dark Bento UI + Offline PWA**: Crisp light bento theme by default with a one-tap dark mode toggle (`◐`), `manifest.json`, and Service Worker (`sw.js`) caching.

## Mobile & Phone Compatibility

- **Responsive Phone Layouts (`360px–430px` to Desktop)**: Adaptive multi-column and stacked grids tuned for narrow phones (`≤380px`, `≤480px`) up through tablets and desktops (`≥640px`, `≥1024px`), with `env(safe-area-inset-*)` padding for notched devices, touch-friendly targets (`touch-action: manipulation`, `44px` drawer links), a horizontal quick-pill module strip, a floating mobile bottom navigation bar, and an *All Tools & Guides* drawer.
- **Virtual-Keyboard Viewport Stability**:
  - Uses `viewport-fit=cover, interactive-widget=overlays-content` so opening the mobile keyboard does not resize or reflow the layout viewport.
  - Locks `--stable-vh` on width/orientation changes only (ignoring virtual-keyboard height shifts), hides the floating bottom nav while typing (`.kb-open`), and restores scroll bounds cleanly on blur to prevent screen jumping.
  - Enforces `font-size: 16px` on mobile text inputs, textareas, and selects (`@media (max-width: 768px), (pointer: coarse)`) to prevent iOS Safari auto-zoom, paired with `scroll-margin-top` clearance under the sticky header.

## Tech Stack

- **Frontend**: Static HTML5, CSS3 (custom properties, light/dark themes, responsive Grid/Flexbox), and vanilla modular JavaScript (`js/data/*`, `js/engine/*`, `js/views/*`, `js/app.js`) — zero build step and zero framework dependencies.
- **PWA & Storage**: Web App Manifest (`manifest.json`), Service Worker (`sw.js`), and browser `localStorage` for theme preference and Desert Storm plans.
- **Hosting**: Cloudflare Pages (`https://lastwar-f24.pages.dev`).

## Run Locally

No build tools or package installation are required.

1. Clone or open the project folder.
2. Open `index.html` directly in your browser, or serve the folder with any static HTTP server (recommended so the Service Worker and `manifest.json` load cleanly):

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.
