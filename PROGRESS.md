# Ho Ho Home — Progress

## Done
- MVP (Tasks 1–14): Vite/React/TS/Tailwind, Zod storage, local dates, Welcome/routing, SVG room + 24 advent decorations, drag/keyboard grid, Advent calendar, Countdown, Collection, Snowfall, Settings/backup/dev-clock, a11y, PWA, CSP (`vercel.json`).
- Phase 2 Expansion: 4 SVG scenes (`living`, `bedroom`, `kitchen`, `garden`), 12 indoor/garden furniture pieces, Home Cosmetics, Web Audio ambient sound, New Year countdown, PNG Card Maker, Gift List.
- Cozy Companion & Streak Upgrade (v3):
  - Gift List switched to Philippine Peso (`₱`).
  - Bigger `8×6` (`48`-spot, `4:3`) rooms & garden with normalized furniture proportions & edge clamping.
  - Roaming dress-up Cat Companion (`CompanionCatSvg`, rename, 4 coats, 5 hats, 5 outfits, 4 personalities, petting bubbles).
  - Daily living/motivation notes with waiting notification pop-up + 7-bulb Christmas Light Streak unlocking the Starlight Bundle (Aurora Globe, Aurora Sky, Starlight Cat Wings).

## Current Task
- Mobile fixed-viewport Home Studio refactor (pinned room + unified 4-tab scrollable dock + pinned Cat preview) verified on localhost, ready for user confirmation before Vercel push.

## Decisions
- `STORAGE_VERSION = 3` automatically migrates both `v1` and `v2` saves/backups cleanly.
- `8×6` grid (`48` spots) maximizes decorating space while staying accessible at `375px`.

## Known Issues
- `npm audit`: 0 runtime vulnerabilities; 4 moderate build-time advisories in `glob`/`minimatch` via `vite-plugin-pwa@2.0.0` (`workbox-build`, never shipped in `dist/`).
