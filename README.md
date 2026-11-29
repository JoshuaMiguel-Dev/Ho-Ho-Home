# Ho Ho Home

A cozy, local-first Christmas web app and advent calendar for friends. Each day from December 1 to December 24, open one advent door to unwrap an original kawaii decoration and a warm note, then arrange your keepsakes inside your own holiday room.

## Features
- **Personal Welcome:** Enter your name (1–20 characters) on first launch for a warm greeting (`Welcome home, [name]!`).
- **Cozy SVG Room & Snapping Grid:** Original storybook-kawaii room with a snowy window, fireplace, rug, and bare pine tree. Drag items with touch or mouse (`@dnd-kit/core`), or tap/use Arrow keys + Enter to place items on the `7×5` grid with autosave.
- **24-Day Advent Calendar:** Doors 1–24 unlock on December 1–24 in your local time zone, support catch-up on past days, and each reveal one original SVG decoration plus a short warm message.
- **Christmas Countdown:** Live days and hours until December 25, a festive Christmas Day greeting, and a calm "See you next Christmas" state from December 26–31.
- **Decoration Collection:** Browse every collected keepsake and preview locked items as silhouettes.
- **Gentle Snowfall:** Lightweight canvas snow that respects `prefers-reduced-motion` and includes an on/off toggle.
- **Backup & Reset:** Export and import your progress as a Zod-validated JSON file (`64 KB` max) or reset everything by typing `RESET`.
- **Offline PWA:** Installable on Android Chrome and iPhone Safari with an in-app update prompt and install guide.

## Tech Stack
- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS v4, React Router
- **Drag & Drop:** `@dnd-kit/core` (touch + pointer) plus tap/keyboard grid placement
- **Dates & Validation:** `date-fns` (local calendar dates) and `zod` (versioned `localStorage` & import validation)
- **PWA & Fonts:** `vite-plugin-pwa` (prompt mode) and self-hosted `@fontsource/fredoka` + `@fontsource/dm-sans` (zero external font requests)
- **Testing:** Vitest

## Local Development
```bash
npm install
npm run dev
```

Run tests and inspect the production PWA build locally:
```bash
npm test
npm run build
npm run preview
```

In development (`npm run dev`), Settings includes a collapsible **Dev Tools: Time-Travel Clock** to test any December date, Christmas Day, or year rollover. It is stripped out of production builds.

## Privacy
All of your progress (name, opened doors, room layout, and settings) is stored only in `localStorage` in this browser on this device. There are no accounts, no backend, no analytics, and no tracking. Clearing your browser data deletes your progress; use **Settings → Export JSON Backup** to keep a backup copy.

## Live Link & Screenshots
*To be added after deployment.*
