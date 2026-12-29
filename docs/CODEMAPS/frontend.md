# Frontend

<!-- Generated: 2026-12-29 | Files scanned: 21 | Token estimate: ~850 -->

JS root: `1. App/2. Frontend/1. Source/4. JS/`. Plain JS + jQuery, no framework.

## Entries

- Main: `1. App/5. Dev Only/main.dev.js` (window, menu, IPC; `nodeIntegration` on)
- Page: `1. App/2. Frontend/1. Source/1. HTML/app.html` (sets `$`, loads scripts)
- Bundle: `1. App/2. Frontend/1. Source/4. JS/6. Shared/1. Core/init.js` → `inputHandler.js` (sets globals, runs each `initialize`)
- Order: `I18n` → `Subprocess` → `Settings` → `HeroData` → tabs

## Tabs → main module

- `1. App/2. Frontend/1. Source/4. JS/1. Optimizer & Multi-Hero Optimizer Tab/`: `optimizerTab.js`, `optimizerGrid.js` (`1. Optimizer`), `fribbelsLibrary.js` (`2. Fribbels Hero Library`), `multiOptimizerTab.js`
- `1. App/2. Frontend/1. Source/4. JS/2. Gear & Enhancing Tab/`: `itemsTab.js`, `itemsGrid.js` (`1. Gear Tab`), `enhancingTab.js` (`2. Enhancing Tab`), `constants.js`, `enums.js`, `reforge.js`, `itemAugmenter.js` (`3. Gear`)
- `1. App/2. Frontend/1. Source/4. JS/3. Hero Tab/`: `heroesTab.js`, `heroesGrid.js`
- `1. App/2. Frontend/1. Source/4. JS/4. Importer Tab/`: `importer.js`, `importerTab.js`, `scanner.js`, `saves.js`
- `1. App/2. Frontend/1. Source/4. JS/5. Archetype Tab/`: `archetypeTab.js`, `archetypeStore.js`, `archetypeScorer.js`
- `1. App/2. Frontend/1. Source/4. JS/7. Gear Analysis Tab/`: `gearAnalysisTab.js`, `gearScorer.js` (`<script>` tags in `app.html`, not bundled)

## Shared code

In `1. App/2. Frontend/1. Source/4. JS/6. Shared/`:

- `1. Core`: `files.js` (paths, fs), `utils.js`
- `2. Models`: `item.js`, `stat.js`, `optimizationRequest.js`
- `3. Services`: `api.js`, `subprocess.js`, `heroData.js`, `artifact.js`, `damageCalc.js`, `setData.js`, `rtaStats.js`, `stoveRta.js`, `communityBuilds.js`, `diskCache.js`
- `4. UI`: `1. Components` (`dialog.js`, `settings.js`, `notifier.js`), `2. Display`, `3. i18n`, `4. Renderer` (`gridRenderer.js`)

## Backend calls

`1. App/2. Frontend/1. Source/4. JS/6. Shared/3. Services/api.js`: `post` → `http://localhost:<backendPort>` + route (axios).

- `/system/`: `setSettings`, `interrupt`
- `/items/`: `addItems`, `mergeItems`, `mergeHeroes`, `setItems`, `editItems`, `deleteItems`, `lockItems`, `unlockItems`, `getAllItems`, `getItemById`, `getItemsByIds`, `getItemByIngameId`
- `/heroes/`: `addHeroes`, `setHeroes`, `getAllHeroes`, `getHeroById`, `getBaseStats`, `removeHeroById`, `unequipHeroById`, `lockHeroById`, `unlockHeroById`, `unequipItems`, `equipItemsOnHero`, `reorderHeroes`, `reorderAll`, `setBaseStats`, `setArtifactStats`, `setBonusStats`, `setTargetSpeed`, `setBuildPlanner`, `setSkillOptions`, `setModStats`, `addBuild`, `editBuild`, `removeBuild`, `saveOptimizationRequest`
- `/optimization/`: `prepareExecution`, `deleteExecution`, `optimizationRequest`, `optimizationFilterRequest`, `getResultRows`, `editResultRows`, `getProgress`, `inProgress`, `getBestSoFar`, `getExecutionProgress`, `cancelExecution`

## Webpack: `1. App/4. Both/1. Webpack/`

- `webpack.config.base.js`: renderer manifest deps are `externals` (load from its `node_modules`)
- `webpack.config.renderer.dev.js`: dev server, writes `renderer.dev.js`, starts main
- `webpack.config.renderer.prod.js`: `8. DIST` output `renderer.prod.js`
- `webpack.config.main.prod.js`: `main.dev.js` → `main.prod.js`
