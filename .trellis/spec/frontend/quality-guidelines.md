# Quality Guidelines

> Code quality standards for frontend development.

---

## Overview

This repository maintains three synchronized variants of the SouthPlus userscript:

- `soul-plus-next.original.user.js`: unmodified upstream baseline mirror (upstream 凛+ / 遠坂凛 source, used for diff and compliance review).
- `soul-plus-next.bugfix.user.js`: minimal-invasion bugfix-only variant that tracks the upstream baseline and keeps only the small bugfix hunks (plus independent userscript metadata and conflict detection).
- `soul-plus-next.user.js`: enhanced variant (`@author jiozhaoyue`) that inherits the upstream baseline and layers all enhancements, scoped ad hiding and conflict detection on top.

Upstream 凛+ is actively maintained and receives new releases; always refresh the baseline from the official upstream update source before rebuilding these three files.

---

## Forbidden Patterns

- **Unbound global `fetch()` in userscript sandboxes**: Calling bare `fetch(url, options)` when `@grant unsafeWindow` is enabled loses the `Window` receiver (`this`) under browser hooks (such as Edge `loginCaptureHook.js`), throwing `TypeError: Failed to execute 'fetch' on 'Window': Illegal invocation`.
- **Invasive rewrites for bugfixes**: Do not rewrite helper functions (like `getPostMetadata` or `enhanceBuyButtons`) or introduce top-level wrapper functions when a 1–5 line inline fix in the existing function (`fetchWithRetry`, `applyDarkTheme`, `executeBackgroundBuy`) resolves the root cause.
- **Sharing upstream metadata or update URLs**: Never reuse the upstream `@name`, `@namespace`, `@author` identity, `@updateURL` or `@downloadURL` in either SoulPlus-Next variant. Both variants must keep fully independent update sources on `jiozhaoyue/soul-plus-next`.
- **Hardcoding ad/merchant URLs in CSS selectors**: Scoped ad hiding must use structural/attribute selectors (e.g. `#header a[onclick*=", 'ad'"]`), not literal merchant domains, and must not block network requests or remove DOM nodes.

---

## Required Patterns

- **Explicit `Window` binding in `fetchWithRetry`**:
  ```javascript
  const win = (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window;
  const response = await win.fetch.call(win, url, options);
  ```
- **Minimal bugfix parity**: The bugfix hunks in `soul-plus-next.bugfix.user.js` must stay identical line-for-line in `soul-plus-next.user.js`; the enhanced variant may only add its own enhancement hunks on top.
- **Cross-script conflict detection**: Every variant must claim ownership through shared DOM attributes (`data-rinsp-script-owners` + `meta[name="soulplus-next-owner"]`) and stop with a visible warning when another variant or upstream 凛+ is detected on the same page. Do not rely on shared `window` globals across userscript sandboxes.
- **Scoped header ad hiding**: Enhanced variant only. Apply via a body class toggled from settings, hide only known `#header` promo slots with CSS, never intercept requests or mutate the DOM tree.

---

## Testing Requirements

- Run `node --check` on all `.user.js` variants after any edit.
- Verify `diff(original, bugfix)` contains only metadata, minimal bugfix hunks, branding cleanup and conflict detection.
- Verify `diff(original, enhanced)` contains only the bugfix hunks, enhancement hunks, branding cleanup, scoped ad hiding and conflict detection.
- After headless browser verification, confirm header promo links are hidden when the ad-hide class is applied while the site logo stays visible, and confirm the conflict warning bar renders fixed at the top.
