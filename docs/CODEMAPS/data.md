# Data

<!-- Generated: 2026-12-29 | Files scanned: 28 | Token estimate: ~700 -->

No database: the backend holds state in memory; the renderer persists it to files.

## Backend stores: `1. App/3. Backend/1. Source/1. Java/com/fribbels/db/`

| Store             | Holds                                                            |
| ----------------- | ---------------------------------------------------------------- |
| `HeroDb`          | `List<Hero>` (with builds, saved optimization requests)          |
| `ItemDb`          | `List<Item>`                                                     |
| `BaseStatsDb`     | `baseStatsByName`                                                |
| `ArtifactStatsDb` | `artifactStatsByName`                                            |
| `OptimizationDb`  | one search's `HeroStats` rows, filter, sort, counters, interrupt |

Base and artifact stats are pushed in by the renderer: `heroData.js` → `Api.setArtifacts`, `Api.setBaseStats`.

## Model classes: `1. App/3. Backend/1. Source/1. Java/com/fribbels/model/`

- `Hero`: computed stats, `bonus*` and `aei*` stats, `targetSets`, ids
- `Item`: `gear`, `rank`, `set`, `enhance`, `level`, `main`, `substats`, `augmentedStats`, `reforgedStats`, `mod`, `ingameId`, `equippedById`, `locked`
- `HeroStats`: a result row
- `MergeHero`, `Mod`, `Stat`, `BaseStats`, `ArtifactStats`
- Shapes, in the sibling `request` and `response` packages: they extend `Request` (e.g. `OptimizationRequest`) and `Response`

## Renderer persistence

Folder `Documents/FribbelsOptimizerSaves` (user profile, not the repo):

- `autosave.json` (heroes + items): `saves.js` `autoSave` / `loadSavedData` → `Api.setItems`, `Api.setHeroes`
- `settings.ini` (JSON): `settings.js`
- `e7-archetypes.json`: `archetypeStore.js`
- `gear.txt` and dated exports: default names in `importer.js`, `saves.js`

`localStorage`: optimizer presets (`optimizerPresets_<heroId>`), results cache, grid column state, hero gear matcher, flat-stat calibration, hero-data ETags, dialog presets, gear analysis tab.

## Cache and static JSON

- `1. App/2. Frontend/1. Source/6. JSON/2. CACHE/cache/` (runtime): `herodata.json`, `artifactdata.json`; RTA, community and Stove caches via `diskCache.js`
- `1. App/2. Frontend/1. Source/6. JSON/3. TRANSLATION/locales/`: per language, `translation.json` and `gridlocale.js`

## Scanner → importer

1. `scanner.py` prints hex payload groups separated by `&`, ends with `DONE`
2. `scanner.js` `finishedReading` → POST `getItems` (remote decoder)
3. `convertItems`, `convertUnits` → `ItemSerializer` → `{items, heroes}` text in `.scanExportOutputText`
4. `importer.js` saves it as a file, or reads one → `Api.addItems` / `mergeItems` / `mergeHeroes`
