---
paths:
  - "1. App/2. Frontend/1. Source/4. JS/**/*.js"
  - "1. App/2. Frontend/1. Source/package.json"
  - "1. App/2. Frontend/1. Source/1. HTML/app.html"
---

# AG-Grid

**Fires when:** reading or editing renderer JS, which may create a grid or read its rows, the
renderer `package.json`, which declares the grid package, or `app.html`, which links the balham CSS.

The app is on AG-Grid 33 or later, whose API differs from the old code and from most examples. A wrong
read here returns `undefined` and the action silently does nothing, with no error.

## API

- Read selection with `node.isSelected()` or `api.getSelectedNodes()`, and set it with
  `node.setSelected()`. Never read `node.selected`.
- A single-row grid whose selection drives a preview sets `rowSelection.enableClickSelection` to
  `'enableSelection'`, not `true`: since AG-Grid 37, `true` deselects the sole selected row when it
  is clicked, and the handlers ignore deselection, so the preview would describe an unselected row.
- Column state lives on `api`: where old code or an example calls `columnApi.*`, call the same
  method on `api`. Never add a `columnApi` alias.
- Read and set column filters with `api.getColumnFilterModel()` and `api.setColumnFilterModel()`,
  never `getModel()`/`setModel()` on a filter instance (removed in AG-Grid 37: they do nothing).
  Keep the `refreshFilters` functions synchronous: callers such as `scrollToHero` run straight
  after them. A built-in filter stores the model before `setColumnFilterModel` returns; its Promise
  waits only while cell data types are still being inferred.
- `enableFilterHandlers: true` is set for every grid in `provideGlobalGridOptions`: a custom filter
  or floating filter component must be written as a filter handler.
- Use `ag-grid-community`. Never add the discontinued scoped `@ag-grid-community/*` packages.
- Keep `theme: 'legacy'` in `provideGlobalGridOptions` while the balham CSS is linked: without it
  AG-Grid defaults to its JS Theming API, which conflicts with that CSS. AG-Grid 37 deprecates
  `'legacy'`; moving off it means removing every `ag-grid-community/styles` link and passing a
  Theming API theme in one change.

Evidence: project memory `ag-grid-setup`.
