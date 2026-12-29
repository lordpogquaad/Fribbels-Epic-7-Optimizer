# Dependencies

<!-- Generated: 2026-12-29 | Files scanned: 19 | Token estimate: ~550 -->

## Manifests

- `1. App/package.json`: Yarn; build tooling and Electron
- `1. App/2. Frontend/1. Source/package.json`: npm, no lockfile; renderer runtime
- `1. App/3. Backend/1. Source/pom.xml`: Maven

## Renderer

- UI: `jquery`, `sweetalert2`, `tippy.js`, `awesome-notifications`, `multiple-select`, `pretty-checkbox`, `rangeslider-js`, `sortablejs`, `tinygradient`, `animate.css`, `@fortawesome/fontawesome-free`, `@fontsource/fira-sans-condensed`
- Grid and charts: `ag-grid-community`, `echarts`
- i18n: `i18next` with browser-languagedetector, chained, http and localstorage backends
- Plumbing: `@electron/remote`, `axios`, `tree-kill`, `string-similarity`, `uuid`

## Main process and build

- Runtime: `electron`, `electron-debug`, `source-map-support`, `regenerator-runtime`
- Bundle: `webpack`, `webpack-cli`, `webpack-dev-server`, `webpack-merge`, `terser-webpack-plugin`, `css-loader`, `style-loader`, `mini-css-extract-plugin`, `css-minimizer-webpack-plugin`, `webpack-bundle-analyzer`, `@babel/core`, `core-js`
- Package: `electron-builder`, `@electron/rebuild`

## Backend

- `gson`, `commons-lang3`, `lombok`; tests `junit-jupiter-api`, `junit-jupiter-engine`
- GPU: `aparapi`, `aparapi-jni` (needs OpenCL at run time)
- Runtime: JDK from `JAVA_HOME`

## Scanner

- Python (`py`, `python` or `python3`) + `scapy`; packet capture driver (Npcap; Wireshark on macOS)

## External services

Fetched:

- `krivpfvxi0.execute-api.us-west-2.amazonaws.com/dev`: `getItems` scan decode (`scanner.js`), `getBuilds` (`communityBuilds.js`, `fribbelsLibrary.js`); `scanner.js` can switch to `127.0.0.1:5000`
- Hero and artifact data (`heroData.js`): `raw.githubusercontent.com/RexQian`, `e7-optimizer-game-data.s3-accelerate.amazonaws.com`, `fribbels-epic-7-optimizer-cn.azurewebsites.net`
- RTA stats: `www.epic7rtastats.com`, `static-pubcomm.onstove.com` (`rtaStats.js`); `e7api.onstove.com` (`stoveRta.js`)

Asset URLs: `static.smilegatemegaport.com` (artifact icons), `raw.githubusercontent.com/fribbels` (portraits), `cdn.jsdelivr.net` (dialog theme CSS).

Links only: GitHub, Discord, Buy Me a Coffee, `fribbels.github.io` hero library, `adoptium.net`, BlueStacks support.
