# SoulPlus-Next Modernization Plan (Ongoing)

> Started: 2026-12-16
> Status: in progress

## Current conclusions

The `main` branch now runs a TypeScript + esbuild + Preact build pipeline while keeping the existing userscript behavior in `src/legacy/legacy-core.js`. The `bugfix` branch is a separate, self-contained minimal-fix branch.

Completed:
- `bugfix` branch carries only the upstream baseline + 5 minimal fixes + conflict detection, with its own update URLs pointing to `bugfix`.
- `main` builds `soul-plus-next.user.js` from `src/main.ts` via `scripts/build.mjs` (esbuild IIFE bundle, metadata in `src/userscript.meta.js`).
- Preact modern layer (`src/modern/`): sticky top toolbar, quick settings panel, dark-mode quick toggle, toast-ready styles, modern skin overrides for navigation/reading/list areas, GM/localStorage sync for `hideHeaderAds` and dark mode.

## Unfinished work (next session: do these directly)

### P1. Continue incremental migration of legacy core to TypeScript modules
- Split `src/legacy/legacy-core.js` (19k+ lines) into typed modules under `src/modules/` by functional domain, keeping behavior identical.
- Suggested split order (lowest risk first):
  1. `config/` — config access, defaults, migrations (`initConfigAccess`, `readUserConfig`, `updateUserConfig`).
  2. `storage/` — GM/localStorage helpers (`createLocalStorageProperty`, `createIdStore`, `createRecordStore`).
  3. `network/` — `fetchWithRetry`, `safeFetch`, request rate limiting.
  4. `dom/` — `addElem`, `newElem`, `addGlobalStyle`, `createMutationObserver`.
  5. `theme/` — `customCss`, `darkThemeCss`, `applyDarkTheme`, safe mode.
  6. `thread-list/`, `thread-view/`, `user-pages/`, `settings/` — page-level enhancers.
- After each split: `npm run build`, `npm run typecheck`, `node --check soul-plus-next.user.js`, and a headless CDP smoke test on a local harness page.
- Keep `src/legacy/legacy-core.js` as the single source of truth until a module is verified; remove dead code from legacy only after its module equivalent is confirmed.

### P2. Take over the legacy settings panel with Preact
- The legacy settings panel is built in `initConfigPanel()` (`src/legacy/legacy-core.js`, around `function initConfigPanel`), rendered on `/u.php`.
- Replace it incrementally:
  1. Keep legacy panel mounted but hide it behind a feature flag; render a Preact settings panel reading/writing the same `my_config#<uid>` GM key + `DEFAULT_MAIN_CONFIG` defaults.
  2. Implement typed checkbox/select/text editors compatible with `putCheckBoxItem` semantics (level/inverted/checked styling).
  3. Migrate groups one by one, comparing rendered state with legacy output.
  4. Preserve all "advanced" management actions: export/import settings, blocklist editors, keyword editors.
- Acceptance: every option in legacy `initConfigPanel()` is reachable in the Preact panel; toggling persists to the same GM key; legacy panel is removed or hidden when the new panel is confirmed complete.
- Risk note: this touches persisted user settings — keep backup/export path working at all times.

### P3. Further modernize page chrome
- Consider replacing the legacy floating quick-action overlay (`rinsp-quick-action-overlay`) with a Preact version while keeping the same actions (dark mode, safe mode, keyword editors, settings link).
- Consider modernizing gallery/picwall and notification containers with Preact only after settings takeover is proven stable.

## Verification requirements
- Every change: `npm run build && npm run typecheck && node --check soul-plus-next.user.js`.
- Headless CDP smoke test for toolbar, panel open/close, toggles persistence and ad-hiding behavior.
- `bugfix` branch must never import the TypeScript build pipeline; it stays a standalone single-file userscript.

## References
- `.trellis/spec/frontend/quality-guidelines.md`
- `README.md` (engineering workflow section)
