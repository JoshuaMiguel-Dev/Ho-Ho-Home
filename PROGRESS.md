# Ho Ho Home — Progress

## Done
- MVP (Tasks 1–14): Vite/React/TS/Tailwind, Zod storage, local dates, Welcome/routing, SVG room + 24 advent decorations, drag/keyboard grid, Advent calendar, Countdown, Collection, Snowfall, Settings/backup/dev-clock, a11y, PWA, CSP (`vercel.json`).
- Phase 2 Expansion:
  - Storage v2 + automatic `v1 → v2` migration & expanded Vitest suite.
  - 4 SVG scenes (`living`, `bedroom`, `kitchen`, `garden`), 12 indoor/garden furniture items, live Home Cosmetics (wallpaper, tree finish, sky mood, cat hat).
  - Web Audio API procedural ambient sound (hearth + winter chimes) + New Year countdown (`Dec 26–Jan 1`).
  - Client-side `<canvas>` PNG Christmas Card Maker + Zod-validated Gift List with budget totals.

## Current Task
- MVP + Phase 2 complete on localhost in `Main Projects\Ho Ho Home`. Ready for Final Stage (`"start deployment"`).

## Decisions
- `STORAGE_VERSION = 2` migrates `v1` saves/backups cleanly without losing progress.
- 12 furniture/garden pieces are available immediately so rooms & garden can be decorated even before Dec 1; 24 advent decorations still require opened doors.
- Bottom nav uses 5 tabs (`Home`, `Advent`, `Gifts`, `Card`, `Settings`) with `Collection` linked in Advent & Home tray to stay roomy at `375px`.

## Known Issues
- `npm audit`: 0 runtime vulnerabilities; 4 moderate build-time advisories in `glob`/`minimatch` via `vite-plugin-pwa@2.0.0` (`workbox-build`, never shipped in `dist/`).
