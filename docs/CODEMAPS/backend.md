# Backend

<!-- Generated: 2026-12-29 | Files scanned: 20 | Token estimate: ~800 -->

Root: `1. App/3. Backend/1. Source/1. Java/com/fribbels/` (cite this, not the numbered junctions).
Entry: `Main.start` → `HttpServer` + `createContext`; all routes are POST JSON from `api.js`.

## Routes: route → handler → calls

`/system` → `SystemRequestHandler`

- `interrupt` → `Main.interrupt`, `OptimizationRequestHandler.interruptAll`
- `setSettings` → static settings, `configureGpu`, `StatCalculator` flags

`/items` → `ItemsRequestHandler` → `ItemDb`

- `addItems`, `setItems` → `ItemDb.addItems` / `setItems`
- `mergeItems`, `mergeHeroes` → `ItemDb`, `HeroDb`, `HeroesRequestHandler`
- `getAllItems`, `getItemById`, `getItemsByIds`, `getItemByIngameId` → `ItemDb` reads
- `editItems` → `ItemDb.getItemById`, `calculateWss`
- `lockItems`, `unlockItems` → `ItemDb.getItemsById`
- `deleteItems` → `ItemDb.deleteItem`

`/heroes` → `HeroesRequestHandler` → `HeroDb`

- `addHeroes`, `setHeroes`, `reorderHeroes`, `reorderAll` → `HeroDb`
- `getAllHeroes` → `HeroDb.getAllHeroes`, `addStatsToHero` → `StatCalculator`
- `getHeroById`, `getBaseStats` → `HeroDb`, `BaseStatsDb`
- `removeHeroById`, `unequipHeroById`, `lockHeroById`, `unlockHeroById` → `HeroDb`, `ItemDb`
- `unequipItems`, `equipItemsOnHero` → `ItemDb.unequipItem` / `equipItemOnHero`
- `setBonusStats`, `setTargetSpeed`, `setBuildPlanner`, `setSkillOptions`, `setModStats` → `Hero` setters
- `addBuild`, `editBuild`, `removeBuild` → `HeroDb` builds
- `setBaseStats` → `BaseStatsDb`; `setArtifactStats` → `ArtifactStatsDb`
- `saveOptimizationRequest` → `HeroDb.saveOptimizationRequest`

`/optimization` → `OptimizationRequestHandler` → `OptimizationDb` per execution id

- `prepareExecution`, `deleteExecution` → create / drop the db
- `optimizationRequest` → `optimize` → `optimizeInternal`
- `optimizationFilterRequest` → `OptimizationDb.applyFilter`
- `getResultRows`, `getBestSoFar`, `editResultRows` → `OptimizationDb` rows
- `getProgress`, `inProgress`, `getExecutionProgress`, `cancelExecution` → counters / `interrupt`

## Packages

- `core`: `StatCalculator`, `Sorter`, `SpecialStats`
- `db`: in-memory stores, `TopNResults`
- `handler`: the four handlers and `RequestHandler` (Gson parse, send)
- `model`, `request`, `response`: data shapes
- `enums`: `Gear`, `Set`, `Rank`, `StatType`, sort and filter enums
- `gpu`: Aparapi kernels

## Search path (`optimizeInternal`)

- Permutation count over six slots; refused above `SETTING_MAX_PERMUTATIONS`.
- Results: `TopNResults` (keep-best-N) or a fixed array; `Sorter` orders rows.
- GPU when enabled, usable, set permutations present, large pool, no parallel run: `getOrCreateKernel` → `selectKernel` → `GpuOptimizerKernel` or `SetFormat000OptimizerKernel` → `kernel.execute`.
- Else CPU: nested slot loops, smallest slot first, `StatCalculator` accumulator arrays.

## Build and tests

- `1. App/1. Master/2. PS1/build_backend.ps1` → `mvn clean package` (`1. App/3. Backend/1. Source/pom.xml`, runs tests) → copies to `1. App/1. Master/3. Jar/backend.jar`
- Tests: `1. App/3. Backend/1. Source/1. Java/10. Tests/`
