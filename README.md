# Ho Ho Home

A cozy, local-first Christmas web app and advent calendar for friends. Open one door a day from December 1 to December 24, collect original decorations, and arrange your own warm holiday room.

## Tech Stack
- React + Vite + TypeScript + Tailwind CSS v4
- `@dnd-kit/core` (touch-friendly drag and drop)
- `date-fns` (local calendar & countdown logic)
- `zod` (versioned `localStorage` & JSON import validation)
- `vitest` (unit tests)
- `vite-plugin-pwa` (offline-ready installable PWA)
- Self-hosted fonts (`@fontsource/fredoka` & `@fontsource/dm-sans`)

## Local Development
```bash
npm install
npm run dev
```

Run tests and production preview locally:
```bash
npm test
npm run build
npm run preview
```

## Privacy
All your progress (name, opened doors, room layout, and settings) stays in `localStorage` on your own device and browser. There are no accounts, no analytics, and no tracking. Clearing browser data deletes your progress; use **Settings → Export** to keep a backup.
