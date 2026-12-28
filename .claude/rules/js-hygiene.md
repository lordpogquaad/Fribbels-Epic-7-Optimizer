---
paths:
  - "1. App/2. Frontend/1. Source/4. JS/**"
  - "1. App/2. Frontend/1. Source/5. TS/**"
  - "1. App/package.json"
  - "1. App/2. Frontend/1. Source/package.json"
---

# JS and TS file hygiene

**Fires when:** editing a renderer JS or TS file, or either manifest (where only the last bullet,
the stack rule, applies).

These checks are part of finishing the edit. Each one guards a mistake that passed lint here and
reached a user or a later pass.

## Before the file is done

- Leave the file ESLint-clean. `yarn lint` is the gate, and `yarn lint:fix` clears unused directives.
- Strip any UTF-8 BOM, and check the parse with `node --check`.
- Never blanket-replace a pattern that a helper's own body also contains. Convert call sites one at a
  time, then re-read the helper to confirm it did not rewrite itself.
- Never remove a debug `console.log` or `Log.*` call unless asked. Gate a noisy one with the flags in
  `LogControl.js` instead.
- Never pass text that came from a scan, an imported file or a typed field to `.html()` or
  `innerHTML` unescaped. Set it with `.text()` or `textContent`, or escape it first.
- The renderer is jQuery plus ag-grid. Never add `react`, `redux`, `react-router` or a jest, enzyme or
  testcafe stack to either manifest.

Evidence: project memory `js-file-hygiene`, `log-control`, `renderer-no-react`.
