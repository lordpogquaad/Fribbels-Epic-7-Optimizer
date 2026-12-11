---
name: ag-grid-37-upgrade
description: Lessons from the AG-Grid 36.3 -> 37.0 bump (2026-12-11) - the driver block for subagents, the v37 guide's location, and why the Theming API move was left for a run with screenshots.
metadata:
  type: project
---

Verified 2026-12-11 against ag-grid-community 37.0.0 and the run-pog-e7-optimizer driver of that date.

- A subagent cannot run `.claude/skills/run-pog-e7-optimizer/driver.mjs`: the user-scope
  `guard-process-kill` hook denies any Bash call that runs it, because the file holds `process.kill(`.
  **How to apply:** runtime proof and screenshots for a grid change are the lead's; say so in the
  hand-back instead of claiming them.
- The vendor upgrade guide is in the local docs corpus (`docs_find` host `ag-grid`, page
  `upgrading-to-ag-grid-37.md`); the package's own validation messages (`dist/package/main.cjs.js`,
  the numbered message table) name each deprecation warning, such as 306 for `theme: 'legacy'`.
- Moving off `theme: 'legacy'` is more than variable remapping here: `2. CSS/style.css` forces
  legacy-only layout (header and paging heights `24px !important`, font-icon size and weight on
  `.ag-icon`), and `darktheme.css` sets text colour through `color:`. **Why:** parity needs
  before/after screenshots and UI-section CSS edits, so it is its own unit
  ([[ag-grid-setup]] in project memory holds the integration facts).
- A built-in column filter gets a provided handler whatever `enableFilterHandlers` says
  (`createHandlerFunc` in the package), and `setColumnFilterModel` stores a handler's model before
  it returns. The `refreshFilters` callers (`scrollToHero` straight after) depend on that ordering,
  so wrapping them in `await` changes behaviour.
