# Ho Ho Home

A cozy, local-first Christmas web app and advent calendar for friends. Open one advent door a day from December 1 to December 24, furnish multiple rooms and a snowy garden, customize home cosmetics, make downloadable holiday cards, and track your gift list—all privately on your own device.

## Features
- **Personal Welcome:** Enter your name (1–20 characters) on first launch for a warm greeting (`Welcome home, [name]!`).
- **Expanded Rooms & Snowy Garden (`8×6`):** Switch between **Cozy Living Room**, **Attic Loft Bedroom**, **Baking Kitchen**, and **Snowy Front Garden**—each with its own independent `8×6` (`48`-spot) autosaved layout and realistic furniture baselines.
- **Animated Roaming Cat Companion:** Adopt and dress up a cozy cat roaming in 2D across your rooms and garden (rename, 4 coat colors, 5 hats, 5 outfits, 4 personalities, walking/zoomies/blinking/ear-twitch/stretch/napping `zZz` animations, and tap-to-pet heart hops).
- **Daily Living Notes & Pop-Up Notification:** Open a fresh everyday living & motivation note each day until Christmas, announced by a gentle waiting-note notification pill until you read it.
- **7-Bulb Christmas Light Streak & Starlight Reward:** Light one garland bulb each day you visit; light all 7 bulbs to unlock the **Starlight Reward Bundle** (placeable Aurora Crystal Tree Globe, Aurora Night Sky cosmetic, and Starlight Cat Wings).
- **Furniture, Garden & Home Cosmetics:** Place 12 original indoor & garden furniture pieces right away, and customize wallpaper, tree finish, window/garden sky mood, and cat headgear.
- **24-Day Advent Calendar & Collection:** Doors 1–24 unlock on December 1–24 in your local time zone with catch-up support, original warm notes, 24 kawaii SVG decorations, and locked silhouettes in the Collection view.
- **Christmas & New Year Countdowns:** Live countdown to Dec 25, festive Christmas Day greeting, and Dec 26–31 "See you next Christmas" + New Year countdown (plus a Jan 1 greeting).
- **Christmas Card Maker:** Pick any of your decorated rooms or garden (including your cat companion), customize frame color and message, and download a crisp `1080×1350` PNG card client-side via `<canvas>`.
- **Peso (`₱`) Gift List:** Track person, gift idea, budget in Philippine Pesos (`₱`), bought status, and live totals—Zod-validated and saved locally.
- **Cozy Ambient Sound & Gentle Snowfall:** Soft Web Audio API hearth warmth + winter music-box chimes (zero external audio files) and low-CPU canvas snow respecting `prefers-reduced-motion`.
- **Backup, Migration & Offline PWA:** Versioned `localStorage` (`v3` with automatic `v1/v2 → v3` migration), Zod-validated JSON export/import (`64 KB` max), `RESET` confirmation, offline service worker with update prompt, and Android/iOS install guide.

## Tech Stack
- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4, React Router
- **Drag & Drop:** `@dnd-kit/core` (touch + pointer) plus tap/Arrow-key keyboard grid placement
- **Dates, Validation & Audio:** `date-fns`, `zod`, Web Audio API, HTML5 Canvas
- **PWA & Fonts:** `vite-plugin-pwa` (prompt mode) and self-hosted `@fontsource/fredoka` + `@fontsource/dm-sans`
- **Testing:** Vitest

## Local Development
```bash
npm install
npm run dev
```

Run tests and preview the production PWA build locally:
```bash
npm test
npm run build
npm run preview
```

In development (`npm run dev`), Settings includes a collapsible **Dev Tools: Time-Travel Clock** to test any December date, Christmas Day, New Year countdown, or year rollover. It is stripped out of production builds.

## Privacy
All of your progress (name, opened doors, room & garden layouts, cat companion, cosmetics, daily notes, light streak, gift list, and settings) is stored only in `localStorage` in this browser on this device. There are no accounts, no backend, no analytics, and no tracking. Clearing your browser data deletes your progress; use **Settings → Export JSON Backup** to keep a backup copy.

## Live App
- **Live Site:** https://ho-ho-home.vercel.app/
- **Install as an App (PWA):** Open the link on Android (Chrome → **Install app**) or iOS (Safari → **Share → Add to Home Screen**), or view **Settings → Install on Your Phone** inside the app.
