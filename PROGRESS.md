# Ho Ho Home — Progress

## Done
- Tasks 1–3: Vite/React/TS/Tailwind scaffold, types, Zod storage, date utils (16 tests), Welcome + routing.
- Tasks 4–6: Original SVG room + 24 kawaii decorations, drag/snap/keyboard placement + autosave, 24-door Advent calendar.
- Tasks 7–9: Christmas countdown + Dec 25/post-Dec 25 states, Collection w/ silhouettes, lightweight canvas snowfall + reduced-motion.
- Tasks 10–12: Settings (name, toggles, JSON export/import, RESET, dev-only time-travel), a11y/error states, PWA manifest/SW/icons/install guide.
- Tasks 13–14: `vercel.json` CSP + security headers, opened-door Zod invariant, `npm audit`, final `README.md` & `PROGRESS.md`.

## Current Task
- MVP complete on localhost. Stopped and ready for Final Stage: Deploy once user says `"start deployment"`.

## Decisions
- `appName = 'Ho Ho Home'` in `src/config/app.ts`; slug `ho-ho-home`; self-hosted Fredoka + DM Sans (`@fontsource`).
- `7×5` room grid ensures `≥ 44px` cells at `375px` mobile; supports `@dnd-kit/core` drag + tap/Arrow-key placement.
- CSP uses strict `script-src 'self'`, `font-src 'self'`, `connect-src 'self'`, and `style-src 'self' 'unsafe-inline'` (required by `@dnd-kit/core` / React inline styles).

## Known Issues
- `npm audit`: 0 runtime vulnerabilities; 4 moderate build-time advisories in `glob`/`minimatch` via `vite-plugin-pwa@2.0.0` (`workbox-build`). Fixing via `--force` would downgrade `vite-plugin-pwa` to v1 (incompatible with Vite 8); safe to monitor since build tools never ship in `dist/`.
