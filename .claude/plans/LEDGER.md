# Ledger

Dated record of findings and finished work, newest first, with the evidence behind each. Tags:
`[Repo]`, `[Backend]`, `[Frontend]`, `[Scanner]`, `[UI]`. Open work lives in
[FIX LIST.md](FIX LIST.md). Entries from 2026-06 and earlier were moved here unchanged from the old change logs on 2026-10-30. They were confirmed applied at the time, and Java fixes needed a JAR rebuild unless noted.

## 2027-01-01

- `[Frontend]` **The language switch works (closes `F14`, `F40` and `F52`).** `i18n.js` has the missing function: after i18next has loaded, every `data-t` element gets the chosen language's text, its button label and its tooltip; a text with no translation stays English (`F19`). A language link no longer opens the browser: it saves the choice and reloads the page at the same address, since a changed address lost the page zoom. The choice is kept in `localStorage`, because a page opened from a file keeps no cookies. The tabs now wait for the texts, so the drop-down lists are translated too. Proven in the running app: French, Chinese, Japanese and Russian each translate the page, 399 heroes load, a restart keeps the language, English switches back, and the `translateElement` error at every start is gone.
- `[Frontend]` **The "Maximum RAM" setting is used.** `subprocess.js` read the box in the Settings tab before the saved settings were in it, so the Java engine always got 6 GB. It now reads `settings.ini` (`Settings.readMaxRamGb`). Proven: with 5 saved, the engine ran with `-Xmx5G`. Found through Marcus's question on VS Code's Java settings, where the "Main" launch had no limit either (Java then takes a quarter of the computer's memory): `.vscode/launch.json` gives it `-Xmx6G`, the app's default.
- `[Frontend]` **`@fontsource/fira-sans-condensed` 6.0.2.** The page links the package's own `400.css`; the seven `@font-face` blocks copied by hand into `style.css` are gone. Latin, Greek, Cyrillic and the new "extra" symbol file all load in the running app. 6.0.3 was less than a day old, so npm's one-day wait held it.
- `[UI]` **The window has the app's own title bar, and remembers its size and theme.** `5. Dev Only/WindowLook.js` (main process) and `titleBar.js` (page): the File, View, Window and Help menus sit in the bar, the window buttons take the page's colors, the page opens in the theme used last instead of turning dark seconds later, and a right-click shows cut, copy, paste and select all. Proven in the running app in both themes: size and place after a restart, a menu, the right-click menu. A packaged build was not made.
- `[UI]` **Light mode is readable again.** The color picker's saved colors are made for the dark theme, but were set on the page in both. They now sit in their own stylesheet, which light mode switches off. Gray texts and dark boxes that were fixed in `style.css` are variables with a light value there and the old value in `darktheme.css`, and the white icons of the filter rows are inverted in light mode. A scan of every tab for text under a contrast of 2 went from 26 kinds to the score colors of `U11`. The second scrollbar beside the first is gone as well.
- `[Repo]` **Package updates (`/audit-machine` with `fix`).** `electron` 45.8.3, `eslint-config-prettier` 10.3.0, `webpack-dev-server` 6.5.0, `sweetalert2` 11.27.2, and `minimatch`, `css-what` and `axios` in the lockfile. New types packages for libraries that had none here: jQuery, SortableJS, string-similarity, awesome-notifications and source-map-support. `yarn lint`, `typecheck`, `build` and `format:check` exit 0, and the app runs on the new Electron. There are no overrides in either manifest.
- `[UI]` **`yarn lint:i18n` lists the texts a language lacks, and `yarn lint:i18n:unused` the translations no screen uses.** `i18next-cli` with `1. App/i18next.config.mjs`. The tool alone sees only `i18next.t('…')`, so the config adds the `data-t` elements, the hero and artifact names and the strings in the scripts that are an English key. Both only read; neither is a gate. First run: `F19` has the counts, `F51` is new.
- `[Repo]` **`REVIEW.md` at the repo root tells `/code-review` what matters here:** wrong game numbers, the three copies of the damage rules, lost saves, unescaped text. It also names what to leave out, such as build output and the linked Java folders.
- `[Repo]` **The old report commands start the new reports.** `yarn scan` runs `diag:report:all`, `yarn sonar:report` runs `diag:report:sonar` and `yarn lint:strict:report` runs `diag:report:eslint-strict`; each check has its own report in the config repo's `tools/docs/diag-tools/scan-reports/`. `yarn sonar:scan` runs the Sonar scan for the Problems panel. Removed: `SCAN-REPORT.md`, `SONAR-REPORT.md`, `LINT-STRICT-REPORT.md` (no ticked item in any) and `ScanReport.mjs`. `TYPECHECK-REPORT.md` stays.
- `[Repo]` **Both `package.json` files are `private`.** An accidental `npm publish` is refused. No package is missing, extra or outside its range.
- `[Frontend]` **Babel is gone (closes `F4`).** `CheckPortInUse` and `CheckNativeDep` are `.mjs` files that Node runs itself, so `@babel/core`, `@babel/preset-env`, `@babel/register` and `babel.config.cjs` are removed, about 1,600 lines of `yarn.lock` with them. Both scripts exit 0; `yarn lint`, `yarn typecheck` and `yarn build` exit 0. `yarn dev` and the app were not started.
- `[Frontend]` **A repeated `yarn build` takes seconds (closes `F45`).** `webpack.config.base.js` turns webpack's disk cache on for all three builds, each under its own name. The renderer build took 61 s from nothing; the second full build ended 6 s after the first. `renderer.prod.js`, `style.css` and `main.prod.js` are byte for byte the same before the change, after it, and from the cache.
- `[Frontend]` **The webpack configs hold no rule without a file.** The font, SVG and image rules are gone: `init.js` imports one stylesheet and nothing else of that kind, and the page links the rest itself. Comments that described the old template are rewritten. `tsconfig.json` turns `noImplicitOverride` on and drops three options that only repeat TypeScript's defaults. Found on the way: `core-js` and `regenerator-runtime` are half of the renderer bundle (fix-list `F50`).
- `[Backend]` **`pom.xml` names each shared version once, and a rebuild gives the same jar.** Java, JUnit, Lombok and PMD versions are properties; `maven-clean-plugin` 3.5.0 and `maven-jar-plugin` 3.5.1 are pinned like the rest. `project.build.outputTimestamp` fixes the file times in the jar: two builds gave the same checksum. `build_backend.ps1` passes 160 tests; `yarn lint:java` lists 264 findings, as on 2026-12-30. The new jar differed from the committed one only in its embedded `pom.xml`, so the committed jar stays. `pmd-ruleset.xml` and `.yarnrc.yml` were reviewed and need no change.
- `[Repo]` **`yarn lint:dead` lists unused exports of entry files too.** `1. App/knip.jsonc` turns `includeEntryExports`, `nsExports` and `nsTypes` on: two more unused exports, `runCheck` and `render` in `ScanReport.mjs` (fix-list `F2`). An entry of that file that matches nothing now fails the script (`treatConfigHintsAsErrors`).
- `[Repo]` **Strict ESLint knows that `list[0]` or a regex group can be missing.** `1. App/jsconfig.strict.json` and the root `jsconfig.json` turn `noUncheckedIndexedAccess` on, which ends five false `no-unnecessary-condition` findings (525 typed findings before, 520 after).
- `[Repo]` **The root `jsconfig.json` turns `typeAcquisition` off.** The editor downloaded `@types` packages at start and showed types `yarn typecheck` does not have. The app folder uses `tsconfig.json`, where it is off by default.
- `[Repo]` **The strict ESLint config has seven more bug rules** (a promise settled twice, a dropped callback error, a path joined with `+`, `new require`, a misread `$` in replacement text, a `switch` that misses a value, a hook child process with no timeout). One hit: `CheckPortInUse.js` dropped the error of its port check and said "port in use" instead; it now shows the real error. Run with a free and a busy port: exit 0 and 1, as before.
- `[Repo]` **`engines.node` is `>=26.15.0` (closes `R75`), on Marcus's yes.** 26.12.1, 26.13.1 and 26.15.0 are Node security releases with high-severity fixes (Node's `CHANGELOG_V26.md`), so `>=26` allowed versions with known holes. `eslint.strict.config.mjs` names the same floor for the `.claude` code. `.nvmrc` stays `26`: a version manager takes the newest 26 it has. Node 26.15.1 is installed.

## 2026-12-31

- `[Repo]` **The agents list the new docs host `jscpd`** (jscpd.dev, added to the docs sync on 2026-12-31): the same nine files, by the same two tools.
- `[Repo]` **The agents list the new docs host `claude-dev`.** The docs sync gained `claude.dev` on 2026-12-30, so the host table of "Docs you can search" was one entry short in all nine files. `render-agents.mjs` on `.claude/agent-families/section` rewrote eight, `audit-agent-frontmatter.mjs --fix` rewrote `section-haiku`; nothing else changed. `yarn lint:claude` exits 0.

## 2026-12-30

- `[Repo]` **In-range package updates (`/audit-machine runtimes packages config optimizer fix`).** Outer manifest, through Yarn: `detect-port` 2.1.1, `jscpd` 5.5.0, `typescript-eslint` 8.79.0, `webpack` 5.114.5. Renderer manifest, through npm by exact version and then `install_frontend.ps1`: `sweetalert2` 11.27.0 (11.27.1 was hours old). Each range names its new version.
  - **Checks:** `yarn lint`, `yarn typecheck` and `yarn build` exit 0. The build prints the one webpack warning it printed before the update (the expression `require` in `5. Dev Only/main.dev.js`). `yarn lint:dupes` on `jscpd` 5.5.0 exits 0 and lists 136 duplicates. The app was not started.
  - **Waiting:** `electron` 45.8.3 is inside Yarn's 24-hour gate until 2026-12-31T00:15Z.
  - **Proposals:** `@fontsource/fira-sans-condensed` 6.0.2 is a major. `typescript` stays on 6.0.3 beside the `tsc7` alias. The pom's own dependencies are all current (`yarn outdated:java`).
  - **Found:** `yarn npm audit --all --recursive`, read before the update, lists 81 entries, 36 of them high (fix-list `R73`, rewritten with the parents). The audit of the section agents exits 1 (`R80`, closed the same day, below).
- `[Backend]` **Two pom pins raised on Marcus's yes: PMD 7.31.0 and `maven-enforcer-plugin` 3.8.0.** `build_backend.ps1` exits 0 with its `SUCCESS` line: 160 tests pass, and both enforcer rules pass on JDK 27.0.1.1 and Maven 3.10.3. `yarn lint:java` lists 264 findings, 265 on PMD 7.30.0 just before: 7.31.0 no longer reports `MethodReturnsInternalArray` on `OptimizationDb.getRows`, and no rule is new. The rebuilt jar differed from the committed one only in its embedded `pom.xml`, so the committed `backend.jar` stays.
- `[Repo]` **The section agents match their template again (closes `R80`).** `render-agents.mjs` rewrote the eight members of the `section` family and `agent-wire.mjs --restamp docs` rewrote `section-haiku`. In all nine files only the host table of "Docs you can search" changed: it now lists `remark`, `remark-lint`, `unified-engine` and `unified`, which the docs corpus had gained. `render-agents.mjs --check`, `yarn lint:claude` (the agent audit included) and `yarn lint:prompts` exit 0.

## 2026-12-28

- `[Repo]` **In-range package updates (`/audit-machine runtimes packages config optimizer fix`): `knip` 6.59.0; renderer `sweetalert2` 11.26.40.** `knip` went through Yarn once its 24-hour gate had passed. `sweetalert2` went through npm in the renderer folder by exact version: 11.26.41 to 11.26.43 were under a day old, so 11.26.40 is the newest one older than a day. Each range names its new version.
  - **Checks:** `yarn lint`, `yarn typecheck` and `yarn build` exit 0. The build prints the one webpack warning it printed before the update (the expression `require` in `5. Dev Only/main.dev.js`). `install_frontend.ps1` ran after the npm install and exits 0; `npm ls sweetalert2` in the renderer folder still names 11.26.40. The app was not started.
  - **Waiting on Yarn's 24-hour gate:** `jscpd` 5.5.0 (until 2026-12-29T09:50Z) and `typescript-eslint` 8.79.0 (until 2026-12-29T20:55Z; 8.78.0 clears at 17:07Z).
  - **Proposals:** `webpack-cli` 8.0.0 and `@fontsource/fira-sans-condensed` 6.0.1 are majors. PMD 7.31.0 (7.30.0 now, four `net.sourceforge.pmd` plugin dependencies) and `maven-enforcer-plugin` 3.8.0 (3.7.0 now) are pom pins. `typescript` stays on 6.0.3 beside the `tsc7` alias. The pom's own dependencies are all current (`yarn outdated:java`).
  - **Not rechecked:** the `yarn npm audit` count behind fix-list `R73`.
- `[Repo]` **`webpack-cli` 8.0.0, a major, on Marcus's yes after a read of its changelog against our scripts.** Its floors are met (Node 22.18, `webpack` ^5.112.0, `webpack-dev-server` ^6.2.0), and the two flags our scripts pass, `--config` and `serve --config`, are unchanged; the CLI is ESM now and loads the four CommonJS configs in `4. Both/1. Webpack/`. `yarn lint`, `yarn typecheck` and `yarn build` exit 0, the build with its one known warning.
  - **Open:** `yarn dev` (the `serve` path) was not run; it needs the PC.
  - **Left:** `@fontsource/fira-sans-condensed` 6.0.1 re-splits its subsets, so the seven `@font-face` blocks in `2. CSS/style.css` need the v6 `unicode-range` values and an eighth block for the new `extra` subset, then a look at the app.

## 2026-12-27

- `[Repo]` **In-range package updates (`/audit-machine runtimes packages config optimizer fix`).** Outer manifest, through Yarn: `knip` 6.58.0, `stylelint` 18.3.0, `webpack` 5.114.4, `webpack-cli` 7.3.4. Renderer manifest, through npm and then `install_frontend.ps1`: `i18next` 27.2.17. Each range names its new version.
  - **Checks:** `yarn lint`, `yarn typecheck` and `yarn build` exit 0. The build prints the one webpack warning it printed before the update (the expression `require` in `5. Dev Only/main.dev.js`). `yarn lint:styles` exits 0 on `stylelint` 18.3.0, and `yarn lint:dead` on `knip` 6.58.0 lists what it listed on 2026-12-24 (1 unused file, 41 unused exports). The app was not started.
  - **Yarn's peer warning (`YN0086`):** four unmet requirements. Two are `electron-builder-squirrel-windows`, which `app-builder-lib` asks of `electron-builder` and `dmg-builder`; two are inside `stylelint` 18.3.0's own packages (`@csstools/css-parser-algorithms` and `@csstools/css-tokenizer` 4.0.2 offered to `@csstools/css-calc` 3.4.4). Whether the `stylelint` pair was there on 18.2.0 was not checked.
  - **Waiting:** `knip` 6.59.0 is inside Yarn's 24-hour gate until 2026-12-28T14:43Z. `sweetalert2` 11.26.40 was published at 2026-12-27T15:55Z; it ships inside the app, so it was left for the next run, as Yarn's gate does for the outer manifest.
  - **Proposals:** `webpack-cli` 8.0.0 and `@fontsource/fira-sans-condensed` 6.0.1 are majors. `maven-enforcer-plugin` 3.8.0 is a pom pin (3.7.0 now) and needs one run under the machine's JDK first. `typescript` stays on 6.0.3 beside the `tsc7` alias. The pom's dependencies are all current (`yarn outdated:java`).
  - **Found:** `yarn npm audit --all --recursive` lists 40 advisories, 23 of them high (fix-list `R73`, count updated); the renderer's `npm audit` lists none. `electron-builder` 26.18.1 is npm's `v26` tag while `latest` names 26.18.0; it is not deprecated, so nothing to change. Semgrep's `package-dependencies-check` flags the caret range on the changed `i18next` line: every renderer dependency has one, and that manifest has no lockfile by design.

## 2026-12-25

- `[Repo]` **The launch and backend scripts name no machine folder (Marcus, 2026-12-25: "anything name a hardcoded location needs fixed now").** `start-dev.bat` and `java_home.ps1` take `CLI_NODE`, `CLI_NPM` and `JAVA_HOME` from the process environment, then from the Windows environment store (user, then machine), and stop with one line naming the variable when neither holds it. The written fallback folders are gone, and so is the JDK path in the `build_backend.ps1` message and the `maven_exe.ps1` comment. `.claude/rules/machine.md` states the new behaviour.
  - **Behaviour change:** a `JAVA_HOME` that names a missing folder is kept, and the caller reports the missing JDK; it no longer switches to another JDK.
  - **Proof:** a copy of the `start-dev.bat` lookup block exits 0 with the variables present, cleared, or stored as a `%OTHER%` reference, and exits 1 with the one line for a made-up name. `java_home.ps1` with `JAVA_HOME` cleared in the child reads it from the machine store; a copy with a made-up name stops the calling script with exit 1 and leaves the terminal open (a thrown error, not a process exit).
  - **Checks:** `diag_scan` on the five files reports nothing (PSScriptAnalyzer and Semgrep included); `yarn lint:md` exits 0. The app was not started.
  - **Left, filed:** `R76` (the Yarn plugin path) and `R77` (two paths in `sonar-project.properties`). Claude Code reads no variable in `autoMemoryDirectory`, `permissions.additionalDirectories`, `env` or `$schema` (`settings-reference.md`), so those four rows of `.claude/settings.json` stay written.

## 2026-12-24

- `[Repo]` **The checkers, formatters, caches and ignore files match the other three repos (Marcus, 2026-12-24; `a7ff87d4`).** The config repo holds one list of what each repo must have, and its `npm run lint:configs` reports any difference. New here: `yarn typecheck` and `yarn lint` also read the repo root's own files, `mypy.ini`, `cspell.config.yaml`, `.vscode/extensions.json`, and a cache for every checker under `1. App/node_modules/.cache`.
  - **Java:** PMD reads its security rules, SpotBugs reads the test classes and has the find-sec-bugs detectors. Neither is a gate. Most of the new SpotBugs rows are `CRLF_INJECTION_LOGS` (60), probably noise in a desktop app.
  - **`enableScripts: false`:** no dependency runs an install script. `core-js` is the only one that has one, and it prints a banner.
  - **`F46` done:** `yarn typecheck:strict:report` keeps its own build info in the same cache folder.
  - **Findings fixed on the way:** one merged condition in `scanner.py`, the number base in `dialog.js`, the stop check in the multi-hero loop, and spelling in the docs and the English locale. `backend.jar` is rebuilt from the same Java sources. markdownlint has only line length, list numbers and tabs off, as in every repo (Marcus, 2026-12-24), so the `markdownlint` package went; `markdownlint-cli2` stays.
  - **Checks:** `yarn lint`, `typecheck`, `build`, `test:hooks`, `lint:claude` and the backend tests exit 0. The app itself was not opened.
- `[Repo]` **Biome formats JavaScript, TypeScript and JSON; Prettier keeps Markdown, YAML, CSS and HTML (`81f5151c`, closes `R3`).** The format-only commit changed 2 files; each parses to the same tree before and after. `yarn format:check` runs both tools and exits 0. `package.json`, `localization/` and Claude Code's own settings files stay as written.
- `[Repo]` **Every checker config lists the file types its tool accepts, not only the ones present today (Marcus, 2026-12-24).** ESLint (both configs), jscpd, knip, Biome and `sonar.inclusions` name all eight JavaScript and TypeScript types. `.mts` and `.cts` had no ESLint config before, and the strict config gave `.jsx` and TypeScript files no regexp or promise rules. `yarn lint` exits 0; `yarn lint:strict` reports 657 warnings and no errors.
  - **`.jscpd.json` also covers the other code languages**: Java, Python, PowerShell, Bash, batch, CSS, SCSS, Less and HTML, with the folders that hold them and this repo's hooks and skills. `yarn lint:dupes` now reads 148 files (78 before) and lists 136 duplicates (79 before): 32 in Java, 22 in `app.html`, 2 in CSS and 1 in PowerShell are new. Its `gitignore` key had no effect and `pattern` repeated `format`, so both are gone. Left out on purpose: tests, which repeat their setup, and the locale `gridlocale.js` files, which are translations.
  - **Semgrep lists stay as they are:** Semgrep 1.190.0 does not read `.mts` or `.cts` even when a file is named.
  - **Filed:** fix-list `B49`, the Java duplicates.
- `[Repo]` **The SonarQube website and VS Code hold the same skip and test lists as `sonar-project.properties` (Marcus, 2026-12-24).** The website lacked nine entries and still hid the whole `2. CSS` folder; it now names the two third-party sheets only, so the editor checks the app's own stylesheets. `sonarlint.analysisExcludesStandalone` and `semgrep.scan.exclude` are now written from `.scanignore`. More: CONFIG LEDGER, "SonarQube skip and test lists agree in every repo".

## 2026-12-23

- `[Repo]` **Ignore comments re-checked in all four repos; two here hid nothing and are gone.** `10. Tests/generate-damage-parity.mjs` had two `eslint-disable-next-line no-new-func` comments, but ESLint ignores that file. The script still says "fixture is up to date". The `.remarkrc.mjs` Semgrep marker now names every rule that fires on its line, so the website files it as ignored as well. The scanner's `type: ignore` comments and the five Java `@SuppressWarnings("unchecked")` are all still needed.
- `[Repo]` **The section agents no longer grant or name the denied `mcp__claude-vscode__getDiagnostics` (`e0f04178`).** The user settings deny that tool, so the grant on twelve agents was dead and the bodies told them to call a tool they cannot. The family template (`.claude/agent-families/section/`) names `mcp__config-tools__ide_problems` (`mcp__ide__getDiagnostics` in a terminal session), the eight members are re-rendered and the four `-opus48` lanes lose the grant. Render check, `yarn lint:claude` and `yarn test:hooks` exit 0. The same fix in the config repo is its `cb899db33`.
- `[Repo]` **`biome.json` names the 2.6.12 schema (`fc17c823`)**, after Marcus updated the shared `biome.exe`.

## 2026-12-22

- `[Backend]` **Claude's Java find-references and call hierarchy failed "Internal error" on common names; fixed in the config repo (`2becd7058`), proved live on 2026-12-23.** With JDT's default search scope, a search for a name libraries also use (`Main.start`) parses the Scala library's `.scala` source as Java (a transitive dependency of aparapi) and dies with a NullPointerException. Claude's server wrapper now sends `java.search.scope = projectOnly`; in a scratch workspace of this backend that gives 2 references and 1 incoming call for `start`, and the same 24 references for `HeroDb.getHeroById` as the default scope. In this window's own session, after it came back on 2026-12-23, `findReferences` on `Main.start` returns the same 2 positions and `incomingCalls` the 1 caller. Nothing in this repo changed.
  - **Open:** the test folder is outside the server's project (fix-list row `B48`). This profile's own VS Code settings did not set `java.search.scope`, so the editor probably failed the same way (inferred, not seen); on Marcus's word it is now `projectOnly` in the Poge7optimizer profile, in effect after a window reload, at the cost that the editor's symbol search skips library classes.
  - **Agents:** `section-haiku` lists `LSP` in `tools:` and has a `## Code intelligence (LSP)` section since `014ecadc` (Marcus: "yes add lsp to those agents"); the section agents had it already and the `ui-*` agents stay without. Proved on 2026-12-23: a `section-haiku` dispatched after the window came back had `LSP` in its tool list, and its `findReferences` on `Main.start` and `documentSymbol` on `java_home.ps1` both answered (a session that was running when the grant landed keeps its old agent list until then).
  - **Python:** Claude's pyright answers symbols, references and callers for `scanner.py`. It reports `IP` and `TCP` as unknown import symbols of scapy on the two import lines; `yarn lint:py:types` (mypy) is the gate, so no row.
- `[Repo]` **Package updates from the second `/audit-machine fix` of the day: `globals` 17.15.1, `typescript-eslint` 8.77.0, `webpack` 5.114.2; renderer `axios` 1.23.0.** The first three were the ones waiting on Yarn's 24-hour gate, which passed at 19:29 UTC. `yarn lint`, `typecheck`, `build` and `test:hooks` (113 tests) exit 0; the build's one warning is the known computed `require` in `5. Dev Only/main.dev.js`. Ranges raised in both manifests. The app itself was not opened.
  - **`axios` 1.23.0 was seven hours old on npm when installed** (published 2026-12-22 18:49 UTC; its GitHub release is of 2026-12-21). The renderer's npm install has no age gate, and it ran with `--ignore-scripts`.
  - **Not taken:** `markdownlint-cli2` 0.25.0, outside the declared range; `typescript` 7 stays held. `electron-builder` is current, and `yarn outdated:java` names nothing newer.
  - **`.claude/rules/machine.md`:** every row was re-derived with its own command and none moved, so its date is now 2026-12-22.
  - **Filed:** fix-list `F47`, the Semgrep finding on the renderer manifest's ranged dependencies.
- `[Repo]` **The eight section agents carry the reworded scouting and memory sentences.** The config repo's prompt audit flagged two shared sentences ("Never scout just to double-check yourself", "Write concise notes about what you found and where"); they were reworded at their source there (config commit `21a76539f`). Here the scouting line is this family's own text in `.claude/agent-families/section/family.md`, so it was reworded to match, and `render-agents.mjs` rewrote the eight agents (two lines each). `render-agents.mjs --check` reports all eight match; Prettier is clean; `yarn lint:claude` still exits 1 on the seven older user-scope agent violations, none in this repo's files.
- `[Repo]` **The remark extension checks `.claude/` frontmatter in this window (fix-list `R28`).** A generated `.remarkrc.mjs` at the repo root validates `.claude/agents/*.md`, `.claude/rules/*.md` and `.claude/skills/*/SKILL.md` against the config repo's frontmatter schemas. It needs no `node_modules` at the root, which was the reason `R28` waited: when it loads it finds the config repo through `CLAUDE_CONFIG_DIR` and takes the two remark plugins and the schemas from there (`generate-remarkrc.mjs --config-dir-env`, config commit `9402630ce`). `yarn remark:config` writes it; `yarn remark:config:check`, `yarn scripts:flags:check` and `yarn scripts:aliases:check` exit 0.
  - **Proved from the command line**, the rc loaded through the config repo's `remark`: `backend-opus.md`, `rules/machine.md` and `audit-backend/SKILL.md` give no message; an unknown key in the agent gives "Must NOT have additional properties", and `user-invocable: "yes"` in the skill gives "Must be boolean" at 2:17. A file outside the three surfaces (`CLAUDE.md`) is not checked.
  - **With `CLAUDE_CONFIG_DIR` unset** the rc throws an error that names the variable, and the extension shows it on each Markdown file: a clone without the config repo gets that message, never a silent pass.
  - **Not yet seen in the editor:** the Problems panel row itself, which needs a window reload.
- `[Repo]` **Package updates from `/audit-machine fix`: `knip` 6.57.0; renderer `i18next` 27.2.16.** Commit `30d951fb`, pushed to `origin`. `yarn lint`, `typecheck` and `build` exit 0 (the build's one warning is the known computed `require` in `5. Dev Only/main.dev.js`). Ranges raised in both manifests.
  - **Waiting on Yarn's 24-hour gate** (each published 2026-12-21 between 17:06 and 19:29 UTC): `globals` 17.15.1, `typescript-eslint` 8.77.0, `webpack` 5.114.2. **Not taken:** `markdownlint-cli2` 0.25.0, outside the declared range; `typescript` 7 stays held. `electron-builder` is current.

## 2026-12-19

- `[Repo]` **Package updates from `/audit-machine fix`: `@babel/core` 8.1.9, `core-js` 3.52.0, `electron` 45.8.2, `jscpd` 5.4.4, `webpack` 5.114.1, `webpack-dev-server` 6.4.1; renderer `i18next` 27.2.15 and `i18next-browser-languagedetector` 8.3.2.** `yarn lint`, `typecheck`, `build` and `test:hooks` exit 0 (the build's one warning is the known computed `require` in `main.dev.js`). The dev server was started without Electron: it compiled and served `renderer.dev.js`. The app itself was not opened.
  - **Waiting on Yarn's 24-hour gate:** `knip` 6.57.0, published 2026-12-19 13:21 UTC. **Not taken:** `markdownlint-cli2` 0.25.0, outside the declared range. Java has nothing newer.
  - **Advisories:** `yarn npm audit --all --recursive` lists 33 (21 high, all `tar` through `node-gyp`), down from 189 on 2026-12-04.
- `[Repo]` **TypeScript 7.1.2 (`tsc7`), and `yarn typecheck` keeps a cache.** It writes `node_modules/.cache/tsc/typecheck.tsbuildinfo` in `1. App`. Two probe files proved it: after a type changed in one, the cached run failed the other, and failed it again on a repeat. With the files already read from disk the check takes under two seconds with or without the cache. `typescript` 6 stays for `typescript-eslint`, whose 8.76.0 still asks for `<6.1.0`. `yarn lint`, `typecheck` and `build` exit 0.
- `[Frontend]` **ESLint rules that were switched off are on, and their findings fixed.** `no-undef` is an error (renderer names from a `<script>` tag or a `globalThis` assignment are declared per file; `Log` and `createGridCompat` centrally), unused arguments are reported unless named `_x`, and nine regular-expression rules warn in the strict config. `yarn lint`, `typecheck` and `build` exit 0; strict ESLint went from 661 to 657 warnings. `regexp/use-ignore-case` stays off: it changes how a pattern reads for no gain.
- `[Backend]` **PMD `AvoidDuplicateLiterals` and `RedundantFieldInitializer` are on, and their 23 findings fixed.** Repeated strings became constants and default initialisers went; on the two `OptimizationResponse` flags `@Builder.Default` went with them, which leaves the same `false`. `mvn test`: 160 tests, 0 failures; `yarn lint:java`: 0 for both rules, 265 in all. `backend.jar` was not rebuilt: nothing in its behaviour changed.
- `[Repo]` **SonarQube skips whole folders instead of testing each file inside them.** Its engine walks the repo after a switch from another repo and leaves a folder closed only when the folder itself is listed, so the generated `sonar.javascript.exclusions` now names both `x` and `x/**`: 5,026 rejected entries before, 39 after, the same 326 files left. The SonarQube Cloud exclusion list, the one the editor obeys in connected mode, was brought in step with the file (19 patterns to 35).

## 2026-12-18

- `[Repo]` **Biome, Ruff, jscpd, Stylelint and dependency-cruiser findings show in the Problems panel too.** `lint:biome` prints one line per finding, `ruff.toml` sets the one-line output and `.jscpd.json` prints full paths; the config repo's capture tool reads the rest. Rows saved against findings printed: Biome 354 of 354, Ruff 3 of 3, dependency-cruiser 4 of 4, jscpd 136 for 68 clones (one per place). Stylelint is clean, so its rows are proved by a test only.
- `[Backend]` **PMD, SpotBugs and the strict TypeScript report now show their findings in the Problems panel.** `yarn lint:java`, `yarn lint:spotbugs` and `yarn typecheck:strict:report` each print one line per finding with the real file and line; before, they wrote only a report file. Measured on the saved runs: PMD 266 rows, SpotBugs 430, strict TypeScript 1,000 of 6,060 (the panel keeps the first 1,000 rows of a run, and the summary line says so).
  - **Levels:** PMD and SpotBugs take theirs from the tool's own priority and rank. The strict TypeScript rows are warnings, like strict ESLint: that run is no gate, and `yarn typecheck` owns the real errors.
  - **A failed run cannot look clean:** both Java scripts stop with RC 1 when Maven fails or the report was not written by this run, and a report with no findings lists none.
  - **`maven_exe.ps1` is now a function, `Get-MavenExe`,** which the five backend scripts call; `yarn lint:ps` reported the old shared variable as unused and exits 0 now. Checked with `CLI_MAVEN` set, unset and pointing at a missing folder. `build_backend.ps1` was not run: no Java source changed, and `backend.jar` is tracked.

## 2026-12-17

- `[Repo]` **Package updates from `/audit-machine fix`: `@babel/core` and `@babel/register` 8.1.8, `knip` 6.56.2, `webpack-dev-server` 6.4.0.** `yarn lint`, `typecheck`, `build` and `test:hooks` exit 0 (the build's one warning is the known computed `require` in `main.dev.js`). The dev server was started once from `webpack.config.renderer.dev.js` without Electron: it compiled with no errors and served `renderer.dev.js` with status 200.
  - **Waiting on Yarn's 24-hour gate:** `electron` 45.8.1 and `webpack-dev-server` 6.4.1, both published 2026-12-17.
  - **Java:** `yarn outdated:java` and Maven Central agree that every dependency and plugin in `pom.xml` is on its latest stable release. The renderer manifest has nothing outdated.

## 2026-12-16

- `[Repo]` **One shared skip list: `.scanignore` at the repo root.** The config repo's `scan-ignore.mjs` writes its entries into `.prettierignore`, `biome.json`, `.markdownlint-cli2.jsonc`, `.semgrepignore`, `ruff.toml`, `sonar-project.properties` and `.vscode/settings.json`; edit `.scanignore`, never a generated block (its header has the command). Compared file by file before and after: Prettier, markdownlint, Ruff, Biome and the file watcher see the same files; Semgrep and Sonar drop only generated reports, images, `.github` and the SonarQube binding file. `yarn format:check`, `lint`, `lint:md` and `lint:py` exit 0.

## 2026-12-15

- `[Repo]` **`biome.json` now matches what Prettier, ESLint, strict ESLint and the Sonar profile enforce here.** 83 of 85 ESLint rules, 24 of 97 strict rules and 167 Sonar rules have a Biome rule; `biome lint` reports 0 errors, 339 warnings and 15 notes, and stays report-only. The mapping and the reason for each rule turned off are in the config repo, `tools/docs/lint-tools/BIOME PARITY.md`.
- `[Repo]` **Biome added as a second linter: `biome.json` at the repo root and `yarn lint:biome`.** It reads 96 source files in under a second and reports 0 errors, 134 warnings and 15 notes; most are `useOptionalChain` (92). It is report-only: ESLint stays the gate and Prettier the formatter. The program is the machine's shared copy, not a package of this repo.
- `[Backend]` **`pom.xml` holds the SonarScanner for Maven settings, checked entry by entry against its SonarQube Cloud docs page.** Maven reads only the pom, never the root `sonar-project.properties`, so organisation, project key and name, version, links, sources, tests, JDK and the JaCoCo and SpotBugs report paths are set there, each gap with its reason; `sonar-maven-plugin` is pinned at 5.9.0.7382 with no execution, so no build runs it. `mvn test`: 160 tests, 0 failures, `BUILD SUCCESS`.
  - **Not run, on purpose:** a scan uploads the backend, and it uses the whole repo’s project key, so it would replace that project’s website results with the Java files alone. A separate website project for Java is Marcus’s decision.
  - **Keep in step:** `sonar.projectVersion` in the pom, in the root file and `version` in `1. App/package.json`.
- `[Repo]` **`sonar-project.properties`: `project.settings` and `sonar.scanner.httpExtraHeaders` have a comment saying why they are not set.** Found by the SonarScanner CLI page review; the same two comments went into the other three repos.
- `[Repo]` **`sonar-project.properties` rewritten: every documented scan setting has a value or a comment that says why it has none.** Checked against three SonarQube Cloud docs pages (configuration overview, parameters not settable in the UI, dependency analysis), read back through scanner 5.1.0's own parser: no duplicate, no empty value, every named path exists. No scan was run.
  - **R62 closed:** `sonar.inclusions` now takes `**/*.mjs` and `**/*.cjs`, the Java comment names the directory junctions, and the scope was counted again (86 source files, no tests).
  - **Java stays out of the scan on purpose;** its settings are ready, and adding the backend folder to `sonar.sources` turns it on.
  - **Switched off in the file and on the website:** 20 language switches whose file kind this repo does not have. Python, PowerShell, JSON, YAML and the secrets check stay on.
  - **Dependency analysis is prepared (npm, Yarn, Python, Maven) but off:** it needs a paid plan.

## 2026-12-14

- `[Frontend]` **The seven findings behind SonarQube Cloud's failed quality gate checked: two fixed, five judged not real.** The gate on `main` is `ERROR` on `new_security_rating` (4 against a threshold of 1), from the cloud's last analysis (2026-11-21).
  - **Fixed, `javascript:S4036` twice in `subprocess.js`** (`killPort`, Windows branch): `netstat` and `taskkill` were started by bare name, so the first match on `PATH` ran. A new `windowsSystemTool(name)` resolves `%SystemRoot%\System32\<name>.exe` and falls back to the bare name only when that file is missing. The local Sonar engine (server profile, 425 rules) no longer reports either line; it still reports S4036 on the `lsof` call of the non-Windows branch, left as is (the app ships for Windows only, and `lsof` has no single fixed path). Gates: `node --check`, `yarn lint`, `yarn typecheck` and `yarn build` exit 0 (the build's one known webpack warning, the expression `require` in `main.dev.js`, is not from this change).
  - **Not real, `javascript:S1523` three times in `10. Tests/generate-damage-parity.mjs`** (lines 81, 100, 123): the `new Function` calls evaluate this repo's own tracked `heroData.js` and `damageCalc.js` to build a test fixture. No outside input reaches them, and the script is a developer tool that never ships.
  - **Not real, `jssecurity:S8689` twice in the same file** (lines 218, 219): the logged text is a slice of the hero-multiplier fixture JSON, not a secret or personal data.
  - **Open:** source is never uploaded to SonarQube Cloud, so its gate keeps the 2026-11-21 result until the seven issues are marked there (two as fixed, five as false positive) or a cloud analysis runs. Marking them is Marcus's decision.

- `[Repo]` **Sonar scope set everywhere, and the setup checked against SonarQube Cloud's "Configuration overview" page.** Marcus's rule (2026-12-14): a harmless scope setting is set even when its benefit is unproven.
  - **Cloud project settings** (written through the Web API, each re-read and matching): `sonar.exclusions` 11 → 19 patterns (the git-ignored cache, log and trash folders `npm run sonar:folders` listed as uncovered; a rerun reports no candidate left), and `sonar.test.inclusions` set to `**/10. Tests/**`, `**/hooks-test/**`, `**/*.test.js`. The page says only values stored in the UI reach SonarQube for IDE in connected mode, so the scope lives there.
  - **O2 closed, `sonarlint.testFilePattern`** is `{**/10. Tests/**,**/hooks-test/**,**/*.test.js}` (`be3c1b8`). A comma list without braces is one literal glob. The running extension reloaded it with no pattern error; classification is unproven until the connection token is back.
  - **`.vscode/settings.json` excludes** (`e75c8e6`): `1. App/.yarn`, `**/__pycache__` and `**/6. JSON/2. CACHE` added to `search.exclude` and `files.watcherExclude`. Other extensions' start-up file searches honour these; SonarQube's own start-up folder listing honours no setting (it skips only `.sonarlint`, `.git`, `node_modules`, `.DS_Store`: read in the 6.5.0 bundle).
  - **O1 closed, `sonar-project.properties` paths.** `sonar.sources`, the `8. DIST` exclusion and the work folder now start at the repo root (`1. App/...`), the header says so, and the Java comment names the directory junctions (the comment gap of fix-list row R62). Scanner files override the UI values for the keys they set (the page's hierarchy), so this file's shorter `sonar.exclusions` and its `sonar.inclusions` would replace the Cloud lists in a scanner run; no scanner runs here (R20), so both are left as they are.
- `[Repo]` **`/audit-repo` (read-only) against eight SonarQube for VS Code setup pages: five findings filed, nothing changed.** SonarQube for IDE is disabled, so "met" means configured so, not proven live. Each change below waits for Marcus's approval.
  - **O1, `sonar-project.properties` paths.** The file sits at the repo root, but its `sonar.sources` and `sonar.tests` paths (`2. Frontend/...`, `5. Dev Only`, `4. Both`) exist only under `1. App/`, and its header still says to run from `1. App/`. Only the cloud scanner (never run here) and the SonarQube MCP key lookup read it. Proposal: add `sonar.projectBaseDir=1. App` and correct the header, or state in the header that the file serves the key lookup only.
  - **O2, `sonarlint.testFilePattern`.** `.vscode/settings.json` sets `**/test/**`, which matches no tracked path (no path has a `test/` segment). The tests are `1. App/3. Backend/1. Source/1. Java/10. Tests` (24 tracked files) and `.claude/hooks-test`. Proposal: `**/10. Tests/**,**/hooks-test/**,**/*.test.js`.
  - **O3, `java.server.launchMode`.** Default's `settings.json` holds `Hybrid`, while the config repo's `master-list.tsv` records `Standard` as decided and the B45 row (2026-12-07) fixed the classpath race by running standard mode. The requirements page asks for standard mode. Marcus's decision; filed in the config ledger too, since the key is machine-wide.
  - **O4, the folder binding key stays.** B47 (2026-12-07, extension 6.4.0) showed `.sonar-config.json` alone logs the binding but does not sync the server profile, and the 2026-12-10 log of 6.5.0 shows this folder's settings arriving with no project key and its one analysis running on standalone rules. `sonarlint.connectedMode.project` in `.vscode/settings.json` is kept until a live test on 6.5.0 proves the file alone binds.
  - **O5, `sonar.python.version=3.15`.** It is in the scanner-only properties file, so it never reaches the editor. Optional: the same value through `sonarlint.analyzerProperties`.
  - **Not re-derived by the lead (reader-reported):** the Java junctions list 73 and 72 files twice in git, which may double a batch analysis; four JS files under `.claude/` belong to no `jsconfig`; fix-list rows R20 and R62 still name `1. App/sonar-project.properties`.
  - **Open check:** with the extension enabled, one fresh window-open log, to confirm which Java and Node start, whether the binding key, test pattern and exclusions arrive for this folder, and whether analysis uses the server profile. The reference defects of the pages are filed in the config ledger.

## 2026-12-13

- `[Backend]` **`maven-surefire-plugin` 3.6.1 to 3.7.0 in `pom.xml`, approved by Marcus 2026-12-13.** The proposal the `/audit-machine fix` row below left open (the pom pins an exact version). `build_backend.ps1` (`mvn clean package`) under the `JAVA_HOME` JDK: 160 tests run, 0 failures, 0 errors, 0 skipped, `BUILD SUCCESS`, and the `SUCCESS: backend.jar updated` line; the jar is rebuilt and committed with the pom. The run printed no surefire warning; its `WARNING` lines are the tests' own log output and the Lombok `sun.misc.Unsafe` notice, as before.
- `[Repo]` **`/audit-config` drift pass: this repo's settings surface is clean.** `.claude/settings.json` parses and `settings.local.json` is an empty object, untracked and gitignored; `audit_settings` (3 layers, 93 permission rules, 72 hook scripts), `audit_env`, `audit_mcp` and `audit_plugins` reported 0 violations for this project. The 24 project `allow` rules cover lint, typecheck, build, version and read-only git commands, none billable, and the repo configures no MCP server. The findings were all user scope and are filed in the config repo's ledger under the same date.
- `[Repo]` **`/audit-machine fix`: two in-range package updates applied in commit `46cc799`.** Outer manifest (`1. App/package.json`, Yarn 4), by one `yarn up` with `^` ranges: `@babel/core` 8.1.5 to 8.1.7, `eslint` 10.16.0 to 10.17.0. Gates first-hand: `yarn lint`, `yarn typecheck` and `yarn build` exit 0 (the build's one webpack warning, the expression `require` in `main.dev.js`, is not from this update; the build took 226.8 s against 63.1 s, the first after the Babel bump). `yarn up` printed `YN0086` (peer dependencies incorrectly met), not looked into. Left alone: `sweetalert2` 11.26.27 in the renderer manifest (published about two hours before the run, so the next run takes it), `typescript` 7 (held), and `maven-surefire-plugin` 3.6.1 to 3.7.0 (a `pom.xml` pin, so a proposal for Marcus). Maven lists no newer dependency. `.claude/rules/machine.md` corrected in the same run: `mvn` resolves bare in PowerShell and cmd, but Git Bash finds only `mvn.cmd` (measured with `command -v` and `where.exe`).

## 2026-12-11

- `[Frontend]` **AG-Grid 36.3.0 to 37.0.0 in the renderer manifest, approved by Marcus 2026-12-11.** `1. App/2. Frontend/1. Source/package.json`, installed by `install_frontend.ps1`; transitives `ag-stack` 37.0.0 and `ag-charts-types` 15.0.0. Code changes: the four single-row grids (`fribbelsGrid.js`, `multiOptimizerTab.js`, both grids in `heroesGrid.js`) set `rowSelection.enableClickSelection: 'enableSelection'`, because in v37 `true` deselects the sole selected row on click; `itemsGrid.js` (multiRow) keeps `true`; `gridRenderer.js` `navigateToNextCell` uses `api.getDisplayedRowCount()` (`api.getModel()` is not in the v37 GridApi); `inputHandler.js` sets `enableFilterHandlers: true` beside `theme: 'legacy'`; `.claude/rules/ag-grid.md` updated. Evidence: `yarn lint`, `yarn typecheck`, `yarn build` (only the known `5. Dev Only/main.dev.js 27:19-85` warning) and `yarn format:check` all RC 0, run by the lead. Real-app run by the lead through the driver: the Gear grid (2,510 rows) and the Heroes grid (399 rows) render, the Multi-Optimizer grid renders its headers, a hero-row click selects and a second click keeps it selected, a gear-row click selects and a second click deselects (v37 multi-row behaviour), and the console shows no AG-Grid warning or error. Not verified at run time: arrow-key navigation, the Fribbels Hero Library grid, the Optimizer results grid with rows, and the v37 appearance changes (row borders, tooltips). Follow-ups filed as F40 to F43 and U9, and appended to U1.

- `[Repo]` **`/audit-machine` runtimes and packages: five in-range package updates applied in commit `5569305`, pushed to `origin`.** Outer manifest (`1. App/package.json`, Yarn 4), by one `yarn up` with `^` ranges: `electron` 45.6.1 to 45.7.0, `knip` 6.53.0 to 6.55.0, `@types/node` 26.6.11 to 26.6.12. Renderer manifest (`1. App/2. Frontend/1. Source/package.json`, npm), by editing the ranges and running `install_frontend.ps1`: `i18next` 27.2.11 to 27.2.12, `i18next-http-backend` 4.1.2 to 4.1.3 (its declared floor moved from `^4.0.10` to `^4.1.3`). `electron-builder` 26.18.1 is current. Gates, each rc 0: `yarn format:check`, `yarn lint`, `yarn typecheck`, `yarn build`; the build keeps its one existing webpack warning (`5. Dev Only/main.dev.js`, also present on 2026-12-09). The first typecheck after the install took 305 s (cold disk cache on F: after `node_modules` was rewritten); the rerun took 4.6 s. Electron 45.7.0's npm package has no install script, so `yarn up` left `node_modules/electron` without `dist/` or `path.txt`; the binary was fetched with `node install.js` run inside `node_modules/electron` (rc 0, `dist/version` reads 45.7.0), and without that the first `require('electron')` downloads it. Held, proposals only: `typescript` 6.0.3 (7.0.2 is a major) and `ag-grid-community` 36.3.0, pinned exactly (37.0.0 is a major). Maven: `yarn outdated:java` rc 0, nothing newer (worker-reported). Not verified: launching the app on Electron 45.7.0. Not checked: the Python scanner's packages, since no requirements file is tracked.
- `[Repo]` **`/audit-repo` against four VS Code core settings pages (problems, files, search, extensions): one change, `**/node_modules/**` added to `files.watcherExclude` in `.vscode/settings.json`.** 88 settings judged against the Poge7optimizer profile (`4f1684d1`), the workspace file and the tracked `.vscode/`: 13 set, 75 at default, 0 invalid values (type, allowed option and scope against layer), and every exclude pattern in `.vscode/settings.json` points at something that exists. The change: neither package tree was excluded from the file watcher (`1. App/node_modules` holds over 27,000 files, counted up to a 30,000-entry cap; `1. App/2. Frontend/1. Source/node_modules` holds 10,634), and the page's default excludes only `.git/objects`, `.git/subtree-cache` and `.hg/store`; the `files.md` page says to exclude large folders of less interest when the watcher uses a lot of CPU. Proof: `vscode:snapshot` exits 0 and its mirror shows the pattern in this folder's layer; `yarn format:check` exits 0. `extensions.experimental.affinity` in the profile puts the six Python and Jupyter extensions on one host, which matches the 2026-12-03 fix: met. Not measured: the effect on VS Code lag.
- `[Repo]` **`/audit-repo` against five VS Code get-started pages (overview, what-is-vscode, agents quickstart, editor tutorial, intro videos): no change in this repo.** 124 setup rows judged against the Poge7optimizer profile (`4f1684d1`), the workspace file and the tracked `.vscode/`: 20 met, 14 conflict, 90 not applicable, no gap and no reference defect. The conflicts are deliberate: Copilot Chat is not used (`chat.agent.enabled` `false` in Default, applied to all profiles), and the profile sets `chat.checkpoints.enabled` `false`. Met rows of note: `.vscode/launch.json` holds `Main` (java), `Electron: Main`, `Electron: Renderer` and `Electron: Full App`; the profile pins `terminal.integrated.defaultProfile.windows` to `PowerShell`; `files.autoSave` is `afterDelay` from Default, so each save rebuilds the renderer while `yarn dev` runs. Proposals for Marcus, neither recommended while Copilot stays unused: `chat.disableAIFeatures` `true` and `chat.tools.terminal.enableAutoApprove` `false` in the profile. Fix-list rows not re-checked in this run: R49, R52, R53, R58, T8, U2.
- `[Repo]` **R48 closed: `js/ts.experimental.useTsgo` has one home.** `Poge7optimizer.code-workspace` now holds an empty `settings` object and no `useTsgo`; Default (`data/User/settings.json`) sets the key `true` and lists it in `workbench.settings.applyToAllProfiles`, so it reaches this profile. Read first-hand on 2026-12-11; nothing was changed in this run.
- `[Backend]` **B12 closed: the Java language server no longer logs `URISyntaxException`.** The row was filed on `java.settings.url` being a raw path with spaces; in the Poge7optimizer profile it is now `.vscode/jdt.prefs`, a relative path without one. The server's workspace log for this window (`redhat.java/jdt_ws/.metadata/.log`, entries from 2026-12-09 09:01 to 2026-12-10 14:35) holds no `URISyntaxException` line.

## 2026-12-10

- `[Repo]` **`/audit-repo` against the SonarQube for VS Code connect-your-ide pages: no change in this repo.** Met: R3 to R6, R8 (with a log caveat), R12, R13, R20 to R22 (`main` matches the server branch). R11 (`.sonar-config.json` is a single `project` object, not the documented `projects` array) is a reference defect: the installed 6.5.0 `sonarlint-ls.jar` (`SonarConfigLoader`) and the SonarQube CLI that wrote the file both use that form, so it is filed in the claude-config ledger. Proposal: re-test B47 on 6.5.0 and drop `sonarlint.connectedMode.project` only if `.sonar-config.json` alone gives the server profile (625 Java rules, not Sonar way's 608). Not a cause: the 6.5.0 language server applies `.sonar-config.json` with no IDE Labs check (`SonarConfigBindingSource` is the first binding source; `hasJoinedIdeLabs` feeds telemetry only), though the investigating-issues page lists the shared binding as a Labs feature. Optional: `.prettierignore` still lists `.sonarlint`, which no longer exists here.

## 2026-12-07

- `[Repo]` **B47 reverted: `.sonar-config.json` alone does not bind SonarQube for IDE; `sonarlint.connectedMode.project` is back in `.vscode/settings.json`.** Removing that key (commit `bd67207`) and untracking `.sonarlint/connectedMode.json` (moved to `trashcan/2026-12-07-sonarlint/`) left Sonar logging `[multi-project] … bound to projectKey=lordpogquaad_Fribbels-Epic-7-Optimizer` while the project never synced: the Connected Mode view spun on both projects, and every Optimizer analysis ran the default Sonar way profile, 608 Java rules (3 of 3 analyses in the 04:57 and 06:13 launches), against the server profile's 625 (12 of 12 in the 03:30 launch, key present). ⚠ The `bound to projectKey=` line is not proof of a working binding; the Java rule count in `Starting analysis with configuration` is. The folder key was restored from `bd67207~1`; `1. App/sonar-project.properties` names both bindings. Proof of the restore, launch 06:13 after reloads: Sonar synced the projects from 06:34:03 (plugin list, `sonar-python-enterprise-plugin` download) to 06:35:44 (WebSocket to `events-api.sonarcloud.io`), and the next Optimizer analysis, 06:35:53, ran 625 Java rules plus the server-only `pythonenterprise`, `javabugs` and `csecurity` sets. `.sonarlint/connectedMode.json` stays in the trashcan: the folder key alone was enough.
- `[Backend]` **B45 closed: SonarQube for IDE gets the backend's Java classpath again.** The server half (the javac mode that crashed the indexer) was fixed on 2026-11-12 by taking `java.jdt.ls.javac.enabled` out of the profile. The second half was a start-up race: under `java.server.launchMode` `Hybrid` the first `getJavaConfig` answer came back empty and stayed cached for the open file, so `Main.java` showed 5 issues instead of 9 until its tab was closed and reopened (01:11 to 01:42). Fix: `java.server.launchMode` `Standard` in the Default `settings.json` (01:55; SonarQube for IDE's requirements page, "Java analysis", needs standard mode). Proof, launch 03:00: Java started at 03:12:51 when `Main.java` was opened; Sonar's requests timed out until 03:17:27 and the analyses at 03:14:18 and 03:15:33 had no `sonar.java.libraries` (5 issues); the next one, at 03:17:28, had `sonar.java.libraries` and `sonar.java.jdkHome` and found 9 issues with no close and reopen. The slow start and a duplicate-bundle error are filed as B46.
- `[Backend]` **`Main.java` re-indented to 4 spaces by the Java formatter.** Once Java runs in standard mode, `editor.formatOnSave` with `redhat.java` as the `[java]` formatter applies; a save at 03:19 moved `Main.java` from 2 to 4 spaces, the style of the other 73 backend files. Whitespace only (`git diff -w` empty, same line count, so the class files and the jar are unchanged). The formatter's 80-column comment wrap broke one comment into short lines; rewrapped by hand, and `java.format.comments.enabled` `false` set in the Poge7optimizer profile (backed up first; the snapshot mirror shows the key).
- `[Repo]` **`.sonar-config.json` added beside the `.vscode/settings.json` binding.** Written by `sonar link lordpogquaad_Fribbels-Epic-7-Optimizer` (SonarQube CLI); the scanner's `sonar-project.properties` never reaches the IDE (Sonar FAQ). Sonar reads it (the launches at 02:45, 03:00 and 03:30 log `[multi-project] Found '.sonar-config.json'`), and it is where the Sonar MCP key lookup now starts, but on its own it does not sync the project (see the B47 entry above), so the folder key stays.

## 2026-12-06

- `[Repo]` **`npm.packageManager` `"yarn"` in `.vscode/settings.json` (Marcus's call, after the `/audit-vs-setting improve` run below).** On `"auto"` the npm extension's install commands pick npm for the same reason `npm.scriptRunner` did. ⚠ Both keys are resource scope, which resolves per workspace folder, so they also cover the npm-only renderer manifest (`2. Frontend/1. Source/package.json`). That manifest has no `scripts` block, and the npm extension builds its script tasks, its "install dependencies" task and its NPM Scripts view entry only for a manifest whose `scripts` it can read (`npmMain.js`: the scripts reader returns nothing without a `scripts` key), so VS Code offers no Yarn action there today. The settings comment carries the caveat. The same pass set `debug.javascript.unmapMissingSources` `true` in the Poge7optimizer profile (not tracked here). Proof: the snapshot mirror reads `"npm.packageManager": "yarn"` for this folder.
- `[Repo]` **`/audit-vs-setting improve` on the JavaScript Debugger's settings: `npm.scriptRunner` `"yarn"` in `.vscode/settings.json`.** The Poge7optimizer profile turns on the npm scripts code lens (`debug.javascript.codelens.npmScripts` `"all"`). js-debug runs a lens script through the npm extension's `npm.scriptRunner` command for the workspace folder (bundled `extension.js` of js-debug 1.140.1), and on `"auto"` the npm extension looks for a lockfile only at the repo root (`npmMain.js`), finds none and picks npm, so Run/Debug on a `1. App/package.json` script ran `npm run` in this Yarn 4 repo. Set in the folder file, not the profile, because the config folder in the same window is an npm repo. Proof: the snapshot mirror reads `"npm.scriptRunner": "yarn"` for this folder, and the settings checker's output is unchanged. Not yet clicked in the live window; no reload is needed, since the runner is read at each click.

## 2026-12-05

- `[Backend]` **Machine audit (`/audit-machine runtimes and packages --fix`, 2026-12-05 evening): `versions-maven-plugin` 2.25.3 → 2.26.0** in `pom.xml` (approved by Marcus; an exact pin, no range). `yarn outdated:java` ran on 2.26.0 (rc 0, no newer dependency or plugin); `build_backend.ps1` rc 0, 160 tests, 0 failures, `BUILD SUCCESS`, jar rebuilt 20:16. Held: outer `knip` 6.52.0 by Yarn's 24-hour gate (published 12:55Z).
- `[Repo]` **Open: `npx <bin>` from `1. App/` fails in this repo's spaced path, with or without the capture script-shell.** npm hands the bin name quoted (`^"prettier^"`), and the `.CMD` shim's `%~dp0` then resolves to the wrong folder, so the shim is not found. Proved on 2026-12-05 by rolling the script-shell back (`npm config delete script-shell`), seeing the same failure, and re-enabling it. The config repo (no spaces) runs the same `npx prettier` with rc 0. Workaround: `yarn <bin>` or `node node_modules/<pkg>/bin/<bin>`. Fix candidates: an npm or cmd-shim issue upstream; check the npm issue tracker before filing.
- `[Repo]` **Yarn runs are captured.** `.yarnrc.yml` loads the config repo's `yarn-plugin-capture.cjs` (`eba2dc8`): `yarn lint` writes `script-runs/optimizer/lint.md`, `.full.txt` and `.diagnostics.json` and keeps the script's own rc (smoked with rc 0 and rc 2). `yarn install` writes no report. Rollback: drop the `plugins` entry.

## 2026-12-04

- `[Repo]` **Machine audit (`/audit-machine runtimes packages fix`, 2026-12-04 night): in-range updates, declared ranges raised.** Outer (`yarn up <pkg>@^<version>`, each past Yarn's 24-hour gate, 37 h to 70 h old): `@babel/core`, `@babel/preset-env`, `@babel/register` 8.1.5, `concurrently` 10.1.0, `electron` 45.6.1, `prettier` 3.10.2, `stylelint` 18.2.0, with `yarn.lock` (Yarn printed only the known YN0086 peer note). Renderer (`npm install i18next@^27.2.11 --ignore-scripts --legacy-peer-deps --no-package-lock`, then `install_frontend.ps1`, 0 vulnerabilities): `i18next` 27.2.11. Gates: `yarn lint`, `yarn typecheck`, `yarn build` RC 0 (the build's one warning is the known `@electron/remote` `Critical dependency`, F11). Held by Yarn's 24-hour gate, for the next run: `knip` 6.51.1 (21 h old). Not an update: `electron-builder`'s `latest` tag (26.18.0) sits below the installed 26.18.1. Maven: `yarn outdated:java` lists no newer dependency or plugin. `.claude/rules/machine.md`: every row re-derived unchanged, stamp moved to 2026-12-04.
- `[Repo]` **Open: `yarn npm audit --all --recursive` on the outer tree reports 189 advisories (4 critical, 108 high, 59 moderate, 18 low), all transitive in build and dev tooling** (`proxy-addr` and `body-parser` via `express`, `tar` and `undici` via `node-gyp`, `shell-quote` via `launch-editor`, `cross-spawn` via `@malept/cross-spawn-promise` and `cross-env`, `ws` via `webpack-bundle-analyzer`, `@xmldom/xmldom` via `plist`, and others). The 2026-12-02 machine-audit entry below counted 185 (the same 4 criticals) and left them untriaged; this run filed fix-list R73 for them. Not triaged: which are reachable at build or dev-server time, and which a `resolutions` entry or a parent bump would clear, is the next step. The renderer has no lockfile, so `npm audit` cannot run there (ENOLOCK); `install_frontend.ps1` reports 0 vulnerabilities.

- `[Repo]` **Section-agent render check and the `section-haiku` placement (moved from the config CONFIG LEDGER, line L21109, 2026-12-04).** The render-check half is fixed in commit `7778c8c` ("lint:claude checks the section family's render; flag inventory regenerated"): the Optimizer's `lint:claude` now runs the family render check over the eight section agents, which carry `rendered-from: repo:.claude/agent-families/section`. The other half, `section-haiku` sitting outside the family, was decided to stay hand-written (config decision F496), so it has no row. Evidence: `git log` shows `7778c8c`; the config row's close pointer names it.
- `[Repo]` **Run-driver dev-server wait (moved from the config CONFIG LEDGER, line L17059, 2026-12-04; landed in the config repo, not here).** One cold launch's dev server stayed silent for more than 4 minutes under worker load and timed out. It did not reproduce (54 to 67 seconds since). The config run driver's `launch` now waits 8 minutes for the dev server and 3 minutes for the page. Nothing changed in this repo; kept as a record.
- `[Repo]` **`/audit-fix improve` on the Poge7optimizer window's settings layers** (Default, the Poge7optimizer profile, `Poge7optimizer.code-workspace`, `.vscode/settings.json`; sonnet-worker reader, section-haiku applier, lead-verified). A profile key now counts only when VS Code core or an extension live in this window owns it (the profile list plus the workspace's own enabled/disabled overrides). The profile and Default changes are in the config repo's CONFIG LEDGER (2026-12-04 block). In this repo:
  - `.vscode/settings.json`: `yarn.packageJson` moved in from the profile (a path relative to this folder; the `.claude` folder has no `1. App/package.json`). The `python-envs.workspaceSearchPaths` comment now says what Python Environments 1.46.0 does (it ignores a user-level value and logs "can only be set at the workspace or workspace folder level"), and the `java.test.config` comment says all five vmArgs are surefire's own `argLine` in `1. App/3. Backend/1. Source/pom.xml`. Word diff dropped `belongs here rejects`, all intended.
  - The profile's `[jsonc]` formatter is now Prettier, as `[json]` already was: `format:base` runs Prettier over `.jsonc` (`.prettierrc.json` has a `*.jsonc` override), and the built-in formatter's layout is why `.vscode/settings.json` failed `--check`. `.vscode/settings.json`, `launch.json` and `tasks.json` formatted with the repo's Prettier (layout only, arrays onto one line); `prettier --check` RC 0 on all three.
  - Extension-host log of launch `20261204T004212`: Foam crashed the host three times (00:49, 00:56, 00:57), each 1–4 minutes after an unfinished `Loading from directories` over every file of both folders; Default now limits `foam.files.include` to the three memory stores. Re-enabling Foam for this workspace is Marcus's toggle.
  - Open: `.claude/settings.json` fails the repo's `prettier --check` (Claude Code's own settings file, left for Marcus); `versionlens.enabledProviders` is deprecated in the profile (Marcus picks: 11 per-provider `enabled: false` keys, or drop it); `workbench.colorTheme` is unused while `window.autoDetectColorScheme` is true; the `claudeCodeChat.*` keys have no installed owner here (Marcus's call); the `[typescriptreact]` block has no `.tsx` file to format, and the `*.copilotmd` association waits on R8/R23.

## 2026-12-03

- `[Repo]` **R67 closed: `.claude/skills/README.md` is now generated** by the config tool `generate-skills-readme.mjs --skills .claude/skills` (Marcus: adopt the generator). Its "Possible next Skills" ideas became R68 and R69; its authoring note (keep Skill bodies short for Fable 5, never instruct reasoning echo) already lives in the config repo's `rules/no-reasoning-echo-instructions.md` and memory `fable-5-behavior-notes`. `--check` RC 0 after the write.
- `[Repo]` **Section agents can search the docs corpus.** The section family and `section-haiku` are granted `mcp__config-tools__docs_find` and carry the config repo's shared `## Docs you can search` section, one table row per docs host group (ffe3c57). Re-rendered in c154811 after the config template changed: each corpus folder is a code span (a `www.` folder had read as a bare URL, markdownlint MD034) and result paths are explained from the corpus root the run read. The `-opus48` twins read their base's body, so they carry no copy. Gates: `yarn lint:claude` RC 0 (38 agents, 0 violations), `render-agents --check` RC 0, Prettier RC 0; a live `docs:find --host node` printed the mirror path the section describes. R67 (skills README vs its generator) filed for Marcus.

## 2026-12-02

- `[Repo]` **Machine audit (`/audit-machine runtimes packages fix`, 2026-12-02 evening): in-range updates, declared ranges raised.** Outer (`yarn up <pkg>@^<version>`, each past Yarn's 24-hour gate: 35 h and 27 h old): `globals` 17.15.0, `knip` 6.50.0, with `yarn.lock` (Yarn printed only the known YN0086 peer note). Renderer (`npm install axios@^1.22.0 --ignore-scripts --legacy-peer-deps --no-package-lock`, then `install_frontend.ps1`, 0 vulnerabilities): `axios` 1.22.0, which drops its `proxy-from-env` dependency, so the `installedTransitives` snapshot lost that row. Gates: `yarn lint`, `yarn typecheck`, `yarn build` RC 0. Held by Yarn's 24-hour gate, for the next run: `@babel/core`, `@babel/preset-env` and `@babel/register` 8.1.5 (8 h old), `concurrently` 10.1.0 (19 h), `electron` 45.6.0 (19 h), `stylelint` 18.2.0 (14 h). `typescript` stays 6.x (the `tsc7` arrangement). Maven: `yarn outdated:java` reports no newer dependency or plugin; Maven 3.10.2 is the newest 3.x (4.0.0 is `rc-7`). `electron-builder` 26.18.1 is installed while the registry's `latest` tag names 26.18.0; that is information, not a downgrade. `yarn npm audit` (2026-12-02 startup): 185 advisories in the outer tree (4 critical: `cross-spawn` 7.0.3/7.0.6, `proxy-addr` 2.0.7 via express, `shell-quote` 1.10.0 via webpack-dev-server's `launch-editor`, `tar` 7.5.15 via node-gyp), all transitive through build or dev tooling, not triaged. `.claude/rules/machine.md` rows re-derived unchanged, stamp moved to 2026-12-02.
- `[Backend]` **Surefire forks now get `--enable-native-access=ALL-UNNAMED`**, the flag the backend already gets at runtime and under the debugger. Aparapi's GPU path calls `System.load`, which JDK 24+ restricts. The CPU-only suite never reaches it: the run before the change (`mvn test`, JDK 27) printed no native-access warning, so the flag guards a test that reaches the GPU path on a machine with OpenCL. After: 160 tests, 0 failures, `BUILD SUCCESS`, RC 0.
- `[Repo]` **`java.debug.settings.exceptionBreakpoint.skipClasses` `["$JDK", "$Libraries"]` set in the Poge7optimizer profile**, beside `stepping.skipClasses`: a break on a caught exception stays in project code, not in JDK or library internals. Recorded in the config repo's `master-list.tsv` (verdict K, home Profile); the `vscode:snapshot` mirror shows it (RC 0).
- `[Repo]` **R64 closed: the Poge7optimizer profile's `maven.executable.path` now names `apache-maven-3.10.2/bin/mvn.cmd`** (Marcus: "check extension -> adjust settings for what we need"). The file exists, and `npm --prefix "$CLAUDE_CONFIG_DIR" run vscode:snapshot` (RC 0) shows the 3.10.2 path in the mirror. Project memory `java-build` had copied the same 3.10.0 path; it now points at `build_backend.ps1`'s `$env:JAVA_HOME` and `$mvnExe` lines instead.
- `[Repo]` **Java debugging set in the Poge7optimizer profile:** `java.debug.settings.console` `internalConsole`, `hotCodeReplace` `auto`, `stepping.skipClasses` `["$JDK", "$Libraries"]`; `vmArgs` (the aparapi native-access flag) and `java.debug.logLevel` `verbose` stay. Recorded in the config repo's settings master list (config c3d5da84).
- `[Repo]` **Extension settings checked, no other change needed.** ESLint, Prettier, Yarn, PowerShell, TypeScript 7, remark, Maven for Java, Language Support for Java, markdownlint, plus the built-ins (JavaScript Debugger and its companion, JS/TS Chat Features, Node Debug Auto-attach, NPM support, Terminal Suggest), each against the four layers (Default, profile, workspace, folder) and the master list:
  - the TypeScript 7 extension bundles 7.0.2, the same version as `1. App/node_modules/tsc7`;
  - Prettier is pinned to `1. App/node_modules/prettier` (3.10.1) and finds the repo-root `.prettierrc.json`;
  - markdownlint's own precedence puts the repo-root `.markdownlint-cli2.jsonc` above the profile's `markdownlint.configFile`;
  - remark is idle here (`remark.requireConfig` true, no remark config in the repo);
  - auto-attach stays `disabled`, so no debugger bootloader rides on every `node` a terminal starts;
  - the npm panel needs no `npm.scriptExplorerExclude` here, since no `1. App` script requires a string flag.

## 2026-12-01

- `[Repo]` **Section agents now keep headers and comments true as they work (Marcus, 2026-12-01).** `.claude/agent-families/section/family.md` includes the config repo's shared section `{{> @header-upkeep}}` (config 178fe488, text in `tools/tools/agent-tools/lib/agent-section-templates.mjs`) as its own `## Header and comment upkeep` section before `## Limits`: reread the header and comments around a change in every code file created or changed, rewrite (never append) what is stale, keep the usage/flags block, every ⚠ line and exact values, keep a hook's emitted text short, and list those files in the hand-back for the lead's `/analysis fix --no-commit` sweep; the return template's `Comments:` line is that list. The eight sonnet and opus agents were re-rendered with `render-agents.mjs` (`--check`: 8 of 8 match); the four `-opus48` twins read their base at run time and pick it up unedited. `section-haiku.md` got a one-line version and the same hand-back line. Gates: `yarn lint:claude` RC 0, Prettier check clean, `diag_scan` clean (yaml; markdownlint-cli2 not installed in the repo).
- `[Repo]` **Machine audit (`/audit-machine fix`, 2026-12-01): in-range updates, declared ranges raised to each new version.** Outer (`yarn up <pkg>@^<version>`, each 85–97 h old, past Yarn's 24-hour gate): `@babel/core` 8.1.4, `@babel/preset-env` 8.1.4, `eslint` 10.16.0, `eslint-config-prettier` 10.1.9, `knip` 6.49.0, with `yarn.lock`. Renderer (`npm install i18next@^27.2.10 --ignore-scripts --legacy-peer-deps --no-package-lock`, then `install_frontend.ps1`): `i18next` 27.2.10, range `^27.1.1` → `^27.2.10`. Maven: `yarn outdated:java` lists no newer dependency or plugin. `.claude/rules/machine.md`: every row re-derived unchanged, stamp moved to 2026-12-01. Gates: `yarn lint`, `yarn typecheck`, `yarn build` RC 0.
- `[Repo]` **R27 closed: `@babel/core` 8.1.4, `dependency-cruiser` 18.9.0 and `webpack-bundle-analyzer` 5.4.3 are each the registry's latest** (`node_modules/<pkg>/package.json` against `npm view <pkg> version`, 2026-12-01); the 2026-11-02 age-gate holdbacks have all moved.

## 2026-11-28

- `[Repo]` **Found, filed as R64: the Poge7optimizer VS Code profile's `maven.executable.path` names `apache-maven-3.10.0`, but only `apache-maven-3.10.2` is in `1. App/3. Backend/2. Apache Maven/`.** Read from the config repo's `vscode-profiles.mirror.json` during its machine-tools audit (`/audit-fix --improve` over `tools/tools/`, 2026-11-28); the 2026-11-25 Maven update moved the folder and the profile key was not in that change. Nothing changed here.
- `[Repo]` **`config-tool.mjs` never runs a library through the direct form (config repo's `common-tools` audit, Marcus said "apply all proposals", 2026-11-28): commit `ff9b6de`.** `node config-tool.mjs common-tools/config-root.mjs` used to find the config repo's library module, run it and exit 0 with no output. A name through `lib`, `node_modules`, `common-tools` or a dot folder is now "not found" (RC 2), the same guard as the config repo's `find-tool.mjs` (its commit `8fa5b64d`; `config-tool-shims.test.js` there pins the copy). Checked: the library path exits 2, `hook-tools/hook-coverage.mjs --help` still runs (RC 0), `yarn prettier --check` on the file RC 0, `yarn lint` RC 0.

## 2026-11-27

- `[Backend]` **PMD 7.29.0 → 7.30.0 (the machine audit's proposal; Marcus approved, 2026-11-27).** The four `net.sourceforge.pmd` overrides of `maven-pmd-plugin` in `pom.xml` and the comment above them now say 7.30.0. `yarn lint:java` before and after: RC 0 and `BUILD SUCCESS` both times, `PMD version: 7.30.0` on JDK 27, 251 → 265 distinct findings. The change is 15 hits of the new `ControlFlowInTest` rule (fix-list row `T7`) and one `UnusedAssignment` on `OptimizationRequestHandler` `cachedKernel` that 7.30.0 no longer reports. The plugin is bound to no phase, so `backend.jar` is unaffected and was not rebuilt.
- `[Repo]` **Machine audit (`/audit-machine fix`, 2026-11-27): in-range updates.** Outer (`yarn up`, each past Yarn's 24-hour age gate): `@types/node` 26.6.11, `dependency-cruiser` 18.9.0, `electron` 45.5.0, `eslint-plugin-n` 18.6.0, `knip` 6.48.0, `typescript-eslint` 8.74.0, with `yarn.lock`. Renderer (`npm update --ignore-scripts --legacy-peer-deps --no-package-lock`, then `install_frontend.ps1`): `i18next` 27.2.9, `i18next-chained-backend` 5.1.1, `i18next-http-backend` 4.1.2, `sweetalert2` 11.26.26 (the manifest's ranges are unchanged; the installer rewrote only the `installedTransitives` snapshot). Gates: `yarn lint`, `yarn typecheck`, `yarn build` RC 0; the build's one webpack warning is the known `5. Dev Only/main.dev.js` one. Not moved: `eslint-config-prettier` 10.1.9 (published 2026-11-27 08:39 UTC, inside the age gate), `typescript` 7.0.2 (held on 6.x; 7 runs as the `tsc7` alias), PMD 7.29.0 → 7.30.0 (four artifacts, a pom pin: proposal). Maven 3.10.2 and Yarn 4.19.0 are still the newest. `yarn npm audit --all --recursive` lists 161 advisory rows (3 critical, 88 high, 54 moderate, 16 low), all transitive, led by `undici`, `@xmldom/xmldom` and `brace-expansion`; not triaged.
- `[Scanner]` **Python target 3.14 → 3.15, and the stale lint caches cleared (Marcus asked, 2026-11-27).** The machine runs Python 3.15.2. `ruff.toml` `target-version` is now `py315` (and its pyupgrade comment says 3.15); `1. App/sonar-project.properties` `sonar.python.version` follows it, as its comment requires. `yarn lint:py` (ruff 0.17.6) exits 0 with the same 3 findings as under `py314`, and `yarn lint:py:types` reports no issues. Removed, all gitignored and rebuilt on the next run: `.ruff_cache/` (only the 0.17.3 and 0.17.5 folders, neither the installed version), the repo-root `.mypy_cache/` (a 3.14-only cache last written 2026-08-28; mypy runs from `1. App/` now) and `1. App/.mypy_cache/3.14/`. The next runs recreated `.ruff_cache/` at the root and kept `1. App/.mypy_cache/3.15/`.

## 2026-11-25

- `[Backend]` **Maven 3.10.0 → 3.10.2 and `versions-maven-plugin` 2.25.3 (Marcus asked, 2026-11-25).** 3.10.2 is the newest 3.x (Maven Central metadata; 4.0.0 is still `rc-7`). The `apache-maven-3.10.2-bin.zip` from `archive.apache.org` matched Apache's published SHA-512 and was extracted beside 3.10.0 (the folder is untracked; 3.10.0 is left for Marcus to delete); `mvn -v` reports 3.10.2 on JDK 27.0.1.1. Repointed: `build_backend.ps1` (path, zip, message, download URL), `coverage_java.ps1`, `lint_java.ps1`, `lint_spotbugs.ps1`, `outdated_java.ps1`, `.vscode/tasks.json`, the `.claude/rules/machine.md` Maven row, and the user `PATH` entry. `yarn outdated:java` (RC 0) named only `versions-maven-plugin` 2.25.2 → 2.25.3. Gate: `build_backend.ps1` exit 0, 160 tests, 0 failures, `BUILD SUCCESS`, `backend.jar` written 02:29.
- `[Repo]` **Yarn 4.18.1 → 4.19.0 (the 2026-11-21 proposal; Marcus said go, 2026-11-25).** 4.19.0 is npm's `latest` for `@yarnpkg/cli-dist`. `yarn set version 4.19.0` wrote `packageManager` without its `+sha512` hash and stripped the comments from `.yarnrc.yml`, so the rc file was restored from git and `corepack use yarn@4.19.0` wrote the pin with its hash (it also ran `yarn install`: `yarn.lock` unchanged, only the usual YN0086 peer warning). Gates: `yarn lint`, `yarn typecheck`, `yarn build` RC 0; the build's one webpack warning is the known `5. Dev Only/main.dev.js` one (2026-11-21 entry).
- `[Repo]` **One watcher per background run in the section agents (Marcus asked, 2026-11-25): commit `02d3713`.** A worker started about 17 Monitor and `until` loops on one run. The `section` family template and `section-haiku` now say to wait on the one Monitor or completion notice a run has and never start a second watcher or re-run the command; the eight members were re-rendered (render check clean, `yarn lint:claude` 0 violations), and the `-opus48` twins follow their base files.

## 2026-11-24

- `[Repo]` **`.claude/CLAUDE.md` and the six project rules condensed, path-checked and analysed (`/analysis fix`, Marcus asked, 2026-11-24): commit `22eac0a`.** `/condense --no-commit` ran `rewrite-doc`, `doc-compactor` and `doc-reviewer` on all seven: `CLAUDE.md` Memory section moved last; `section-locations.md` gained an "Agents and skills" section; the SpotBugs trap in `machine.md` became its own bullet. Paths (Marcus asked mid-run): every cited path resolves; the `paths:` globs missed files their own directives cover, so `ag-grid.md` now also loads on the renderer `package.json` and `app.html`, and `js-hygiene.md` on both manifests (its stack bullet never loaded before). `/analysis` (`sonnet-worker`, three units) returned 42 findings: 15 applied after first-hand checks (full paths in `section-locations.md` and the `machine.md` table, the package-root hook's exception named by its two npm flags, the `columnApi` and legacy-theme bullets given their action and reason, `.yarnrc.yml` in `deps.md` Fires when, the Electron chain naming where `browserslist` lives); 19 filed as R63; 8 dropped (5 answered in context, a deliberate pin or the keep list; 2 drift leads for `/audit-rules`: the 1440-minute age gate in `deps.md` and the rule list in `RULES.md`). Word diff against the pre-analysis copies lost only the replaced words. Gates on the seven files: Prettier, markdownlint, `check-yaml` (3 rules), `audit-rules.mjs` (6 project rules, 0 violations), `lint-prompt-md` (0 violations, 3 signal notes), all RC 0. Closed as already met: R41 (the `gh` line left `machine.md` in `0ddca35`, 2026-11-08; `grep` finds no `gh`), R42 (`CLAUDE.md` lists base, main.prod, renderer.dev and renderer.prod, and `5. Dev Only/main.dev.js`), R43 (`RULES.md` names machine facts, section ownership and path-scoped traps, and points to `CLAUDE.md` for commands).
- `[Repo]` **`.claude/rules/README.md` renamed to `RULES.md` (Marcus asked, 2026-11-24), matching the config repo's `rules/RULES.md`.** It still loads as an always-loaded rule (every `.md` in `.claude/rules/` does). `.claude/tools.config.json` → `rules.alwaysLoadedTopicRules` and FIX LIST row R43 now name `RULES.md`. `audit-rules.mjs` from the repo root: exit 0, 6 project rules, 0 violations. Older ledger entries keep the old name.

## 2026-11-22

- `[Repo]` **`1. App/sonar-project.properties` and the local scan's scope, read over (Marcus asked, 2026-11-22): the keys hold, three gaps filed as R62.** The file: project key, organization and host are valid and are the ones `.sonarlint/connectedMode.json` uses; `sonar.python.version=3.14` equals `target-version = "py314"` in `ruff.toml`; the webpack bundles are git-ignored and outside `sonar.sources`; no script runs a cloud scan (R20 stays open, and Marcus, 2026-11-22: "dont use npm run sonar", the config repo's cloud scanner). Gaps: `sonar.inclusions` (`**/*.js,**/*.ts,**/*.py`) leaves out the three `.mjs` build scripts under `4. Both/2. Build/1. Scripts/` (`ScanReport.mjs`, `TypecheckReport.mjs`, `config-tool.mjs`); the Java comment says the sources sit behind "symlinked package folders", while the real sources are in `com/fribbels/` and the numbered folders are directory junctions; the scope the file names is about 40,400 lines (a scratch line count of the tracked files it matches), about 9,600 under the 50,000-line limit the config repo's own `sonar-project.properties` names, so count again before R20 widens it. The server's last analysis read 65,748 lines over 125 files at a commit of 2026-11-19 (sonarqube MCP `get_component_measures`), a wider set than this file names. The local scan (`yarn sonar:report`, the config repo's `diag-scan-repo`) does not read this file: it takes the tracked JS and TS files, 101 here (68 app JS, 10 build scripts, 4 webpack configs, 3 main-process files, 4 root configs, 4 under `.claude/`, 1 backend test helper, 7 `gridlocale.js` tables), skips git-ignored files, `.d.ts` and the engine's default folders, and scans no Python or Java because its engine is JS and TS only; this repo has no `.claude/sonar-ignore.json` and marks no file `linguist-vendored`. In connected mode the editor applies the SonarCloud project's own exclusion settings, which were not read from here.
- `[Repo]` **Config skill and rule auditors run against this repo (2026-11-22, by plain `node` from the repo root during the config repo's skills-anywhere build): nothing new.** `audit-skill-wiring.mjs`: exit 0, 5 project skills, 0 violations, and the four `AUDIT_MODES_MISSING` notes of R57 unchanged. `audit-rules.mjs`: exit 0, 6 project rules, 0 violations.

## 2026-11-21

- `[Repo]` **Machine audit (`/audit-machine fix`, 2026-11-21): in-range updates.** Outer (`yarn up`, all past Yarn's 24-hour age gate at 02:49 UTC on 2026-11-22): `@babel/core` 8.1.3, `electron` 45.4.1, `knip` 6.47.0, `markdownlint-cli2` 0.24.2, `stylelint` 18.1.0, `stylelint-config-standard` 41.1.0, `webpack` 5.113.0, with `yarn.lock`. Gates: `yarn lint`, `yarn typecheck`, `yarn build` RC 0 (the build prints one webpack warning, "Critical dependency: the request of a dependency is an expression", for the `require(path.join(…))` of `@electron/remote/main` in `5. Dev Only/main.dev.js`: it comes from the source, not from the bump). Electron 45.4.1 was built against, not launched. `yarn lint:md` and `yarn lint:styles` RC 0 before and after; `yarn lint:dead` RC 1 before and after with identical output. Not applied: renderer `i18next` 27.2.2 → 27.2.3 (in range, published 2026-11-21 16:16 UTC; left for the next run because it was under a day old: the lead's own call, npm has no age gate). `electron-builder` 26.18.1 is installed while the registry's `latest` tag names 26.18.0: current. Held: `typescript` 7 (the `tsc7` alias is the deliberate major). Maven (`yarn outdated:java`, RC 0): no dependency or plugin has a newer version. Proposals: Maven 3.10.0 → 3.10.1 (2026-11-15; the repo-local copy, its folder name, `lint_java.ps1`, `.claude/rules/machine.md` and the user `PATH` entry move together), Yarn 4.18.1 → 4.19.0 (`packageManager` pin). The `.claude/rules/machine.md` rows re-derive unchanged (JDK junction → `jdk-27.0.1.1`, Maven on `PATH`, `.m2`, Npcap, scapy 2.8.0, ruff 0.17.5, Yarn launcher in `npm-global`); the runtime-log row was not re-derived, so the file's 2026-11-05 stamp stays.

## 2026-11-20

- `[Repo]` **Machine audit (`/audit-machine`, 2026-11-20): newer packages and Maven; nothing applied.** Outer `1. App/package.json` (`npm outdated`, RC 1), past Yarn's 24-hour age gate at 02:26 UTC on 2026-11-21: `electron` 45.3.4 → 45.4.1 (published 2026-11-19 02:04 UTC), `webpack` 5.112.2 → 5.113.0 (2026-11-19 21:42 UTC). Inside the gate until the time shown: `knip` 6.47.0 (2026-11-21 11:44 UTC), `markdownlint-cli2` 0.24.2 (07:01), `stylelint` 18.1.0 (09:33), `stylelint-config-standard` 41.1.0 (09:51), `@babel/core` 8.1.3 (17:26). Held: `typescript` 6.x. `electron-builder` 26.18.1 is newer than its `latest` tag (26.18.0): no action. Renderer: current. Maven (`yarn outdated:java`): dependencies and plugins current. The repo-local Maven is 3.10.0 and upstream is 3.10.1 (`maven.apache.org/download.cgi`); moving it changes the `mvn` path in `.claude/rules/machine.md`, the `$mvnExe` line in the PS1 scripts and the user `PATH`. Project `machine.md` rows re-derived: repo root, JDK junction (`lint_java.ps1` `JAVA_HOME`), Maven, Yarn 4.18.1 (`packageManager`), Npcap, `scapy` 2.8.0, `ruff` 0.17.5 all hold. Open: `/audit-machine optimizer fix` for the outer set; the Maven 3.10.1 move is Marcus's call.
- `[Backend]` **Claude's Java language server answers, with Lombok and without writing `target/`.** After the reload, `LSP` on `Main.java` returned its symbols and `goToDefinition` on `HeroStats::getAtk` (`core/Sorter.java`) resolved to the Lombok field in `model/HeroStats.java`. Three fixes, all in `jdtls.cmd` and its `jdtls-proxy.mjs` beside it in the npm-global folder (machine tools, outside this repo): the server now loads the Java extension's bundled Lombok as `-javaagent`, since without it every Lombok accessor read "undefined"; the proxy sets `java.autobuild.enabled=false` in the `initialize` request, and the jdtls workspace stores `description.autobuilding=false`; Python is called by path. Why autobuild matters: at 05:15 VS Code's Java server could not empty `target/test-classes` (`AccessDeniedException` on `MergeItemsTest.class`) while Claude's jdtls was building there, and those classes were built without Lombok, so run `mvn clean` (or `build_backend.ps1`, which cleans) before a bare `mvn test`, `coverage:java` or `lint:spotbugs`. A cold start took about 2 minutes, over the plugin's 120 s limit; the next call worked. It also wrote Eclipse metadata into `3. Backend/1. Source/` (`.project`, `.classpath`, `.settings/` at 05:14, `.factorypath` at 06:06; `1. App/.gitignore` covers all but `.factorypath`); `jdtls.cmd` now passes `-Djava.import.generatesMetadataFilesAtProjectRoot=false`, and deleting the four leftovers is Marcus's call. `.claude/rules/machine.md` → "Traps" now names both servers. `jdtls-lsp` and `pyright-lsp` are enabled in this repo's `.claude/settings.json` only. Also seen in VS Code's Java log: Test Runner for Java 0.47.0 ships `org.objectweb.asm` 9.10.1, which redhat.java 1.58.0 already loads, so its bundles fail to install ("Failed to load extension bundles"), and Java test discovery in the Testing view may not work until the two extensions line up. ↩ target: Marcus (extension versions).
- `[Repo]` **Agent audit (`/audit-agents deep fix`, 2026-11-20): three fact fixes in the section agents.** Shards P1 (backend, scanner, section-haiku) and P2 (frontend, ui) verified 13 of 13 project agents; Gates 1-4 RC 0 before and after. Fixed in the template and `members.json`, then re-rendered: the `diag_scan` line named a Java/Python gap for every section, but `diag_scan` also returns exit 2 for `.html`, `.css` and `.json` (P2 probed one of each), so a per-member `{{scan_gap}}` token now names each section's own unscanned types; the frontend traps cited `overhaul-plan-2026-08.md` for `npmMinimalAgeGate`, which that memory never mentions, now `.claude/rules/deps.md`. `section-haiku.md`: section paths are relative to `1. App/` while the shell starts at the root, and a root pathspec returned RC 1 with no output (P1 ran it), so the step now says so. Proposals: R60; the OCR data file: R61. LSP: pyright answers; jdtls waits on a window reload (a cached "not found" from before `jdtls.cmd` existed).

## 2026-11-19

- `[Backend]` **Maven pins moved (Marcus's go, 2026-11-19).** `pom.xml`: `commons-lang3` 3.21.0 → 3.22.0, `versions-maven-plugin` 2.25.1 → 2.25.2. `build_backend.ps1`: the first run failed in `maven-clean-plugin` (could not delete `target\classes\com\fribbels`, the Java language server's first build after a VS Code restart); the rerun was `BUILD SUCCESS`, 160 tests, 0 failures, `backend.jar` rewritten 2026-11-19 09:18. `yarn outdated:java` RC 0: no newer dependencies or plugins, JUnit milestone no longer listed. Also on this machine: pip `regex` 2026.11.19; `pip check` shows only the known `langsmith` → `zstandard` gap.
- `[Repo]` **Machine audit (`/audit-machine fix`, 2026-11-19): in-range updates.** Outer (`yarn up`): `electron` 45.3.4 with `yarn.lock`; Yarn's 24-hour age gate holds `electron` 45.4.1 (published 2026-11-19 02:04 UTC) and `knip` 6.46.0 / 6.46.1 (2026-11-18 16:30 / 21:45 UTC). Renderer (`npm update --ignore-scripts --legacy-peer-deps --no-package-lock`, then `install_frontend.ps1`): `i18next` 27.2.2, `i18next-chained-backend` 5.1.0, `i18next-http-backend` 4.1.0 in range; `installedTransitives` regenerated. Gates: `yarn lint`, `yarn typecheck`, `yarn build` RC 0. Maven (`yarn outdated:java`): `commons-lang3` 3.22.0 and `versions-maven-plugin` 2.25.2 are pom pins, proposals as on 2026-11-18; JUnit 6.2.0-M1 is a milestone. The `.claude/rules/machine.md` rows re-derive unchanged (Maven on `PATH`, `.m2`, Npcap, scapy 2.8.0, ruff 0.17.5, Yarn launcher in `npm-global`).

- `[Repo]` **Skill audit (`/audit-skills deep fix`, 2026-11-19): six fact fixes in the project skills.** A `skills-auditor` shard verified 5 of 5 project skills plus `section-audit.md` and `README.md`. Fixed: `audit-backend` says `coverage:java` also exits 1 on a failing test (`coverage_java.ps1` header); `audit-frontend` gives the real exit codes of `lint:dead` (1 means findings) and `lint:deps-graph` (the count of error-severity violations); `audit-scanner` puts naming-by-code and the logged drops in `scanner.js` (`convertUnits`, `heroNameForCode`) and the unknown-name filter in `4. Importer Tab/2. Importer/importer.js`, outside scope; `audit-ui` says the asset comparison covers `3. ASSETS/1. PNG` only (`ui-drift.mjs`); `run-pog-e7-optimizer` gives Node 26+ from `engines` (the driver needs 22+); `README.md` cites `$CLAUDE_CONFIG_DIR/...` in place of `~/.claude/...`. Gates: `yarn lint:claude` RC 0 (5 project + 34 user-scope skills, 0 violations), Prettier check on `.claude/skills/**/*.md` RC 0. Left open: R57 still covers the four `AUDIT_MODES_MISSING` notes; optional notes and B12's status filed as R59.
- `[Repo]` **R40 closed: already met.** `/audit-backend` Scope names `build_backend.ps1`, `lint_java.ps1`, `lint_spotbugs.ps1`, `coverage_java.ps1` and `outdated_java.ps1` under `1. Master/2. PS1/` (verified 2026-11-19 in the skill's Scope section).

## 2026-11-17

- `[Repo]` **Machine audit (`/audit-machine`, 2026-11-17): the 2026-11-16 package findings below still stand, with these newer versions; still on hold with the app code.** Outer `1. App/package.json` (`npm outdated`, RC 1): `electron` is now 45.2.3 → 45.3.4, which was published 2026-11-17 19:08 UTC and is inside Yarn's 24-hour age gate until 2026-11-18 19:08 UTC. `typescript-eslint` 8.73.0 and `dependency-cruiser` 18.8.0 are now past the gate. The rest are as on 2026-11-16, and `typescript` stays on 6.x. Renderer (npm): `i18next` 27.1.1 → 27.1.5, `i18next-browser-languagedetector` 8.3.0 → 8.3.1, `jquery` 4.0.0 → 4.1.0. Maven (`yarn outdated:java`, RC 0) is unchanged: `commons-lang3` 3.22.0, `versions-maven-plugin` 2.25.2, and JUnit 6.2.0-M1, a milestone that is not proposed. The repo-local Maven 3.10.0 → 3.10.1 is unchanged. This repo's `.claude/rules/machine.md` rows were re-derived (JDK junction, Maven, `.m2`, Yarn, Npcap, `scapy`, `ruff`), and every one still holds. ↩ target: Marcus, when the app-code hold lifts.

## 2026-11-16

- `[Repo]` **Machine audit (`/audit-machine`, 2026-11-16): newer packages in both manifests and Maven, on hold with the app code.** Outer `1. App/package.json` (`npm outdated`, RC 1): past Yarn's 24-hour age gate are `@babel/core` 8.1.0 → 8.1.2, `@babel/register` 8.0.6 → 8.1.2, `eslint` 10.15.0, `knip` 6.44.2 → 6.45.1, `markdownlint-cli2` 0.24.1, `prettier` 3.9.10 → 3.10.1 and `webpack-bundle-analyzer` 5.4.3; still inside the gate on 2026-11-17 00:24 UTC (`npm view <pkg> time`) are `electron` 45.2.3 → 45.3.3, `typescript-eslint` 8.73.0 and `dependency-cruiser` 18.8.0. `electron-builder`'s `latest` tag (26.18.0) is below the installed 26.18.1: no action. `typescript` stays on 6.x. Renderer (npm, no age gate): `i18next` 27.1.1 → 27.1.3; `npm audit` cannot run there without a lockfile (ENOLOCK, by design), and `yarn npm audit` in `1. App` exits 0 with no advisories. Maven (`yarn outdated:java`, RC 0): `commons-lang3` 3.21.0 → 3.22.0, `versions-maven-plugin` 2.25.1 → 2.25.2; JUnit 6.2.0-M1 is a milestone, not proposed. The repo-local Maven is 3.10.0; 3.10.1 is out (maven.apache.org). FIX LIST R27 names versions these packages have since passed (Babel 8.0.10, dependency-cruiser 18.7.0, analyzer 5.4.0): it looks stale. ↩ target: Marcus, when the app-code hold lifts.

## 2026-11-12

- `[Repo]` **Review fixes to the four pinned lanes and the refusal route.** The config repo's code review of the agent templates build found three gaps here. Each `-opus48` lane named its effort level without the reason, which the authoring rule requires: the reason now sits in the lane's own `twin:own` block (the level is chosen on the pinned model's own curve, as the generic pinned worker lane's is, and `ui-opus48` says the base's lower level is not carried over). `.claude/rules/section-locations.md` now says the pinned lane carries the Opus mandate, so a refused Sonnet unit moves up a tier, and that a refused `section-haiku` unit goes to the user-scope `opus-worker-opus48`, which the earlier sentence had dropped. `.claude/skills/section-audit.md` step 4 carries the same refusal fallback and the `model`-omitted dispatch. Filed, not fixed: "twin" now has two meanings in the agents (`R56`). Evidence: `yarn lint:claude` exit 0, and the config repo's `agent-wire.mjs` on each of the four lanes exits 0 with no twin drift finding.
- `[Scanner]` **ruff updated from 0.17.4 to 0.17.5 in the global Python (Marcus: "update ruff").** `python -m pip install --upgrade ruff` exit 0. `yarn lint:py` printed the same three findings in `scanner.py` before and after (I001, E501, SIM102), so the update changed nothing this repo sees. Two side findings are filed in the config repo's ledger, because they concern the machine's Python and not this repo: `pip check` reports a package missing a dependency, and pip left a temp folder behind.
- `[Repo]` **Section agents take the shared sections from the config repo's templates, and four pinned `-opus48` lanes exist (commit `f25ef6f`).** `.claude/agent-families/section/family.md` includes the shared Advisor and Agent memory sections (`{{> @advisor-allow}}`, `{{> @agent-memory}}`) in place of its own copy, and reads the effort in its opener from the frontmatter. Its Scouting section keeps this repo's wording under a `**Template exception:**` line, because the lookup scout here is `section-haiku`, which can edit files. That cleared the eight `SCOUT_DRIFT` notes, and the eight rendered agents changed in their Scouting lines only. New: `backend-opus48`, `frontend-opus48`, `scanner-opus48` and `ui-opus48`, made with the config repo's `generate-agent.mjs --twin-of` at `xhigh`. Each points at its base file, keeps no memory and may not consult the advisor. `.claude/rules/section-locations.md` sends a unit the default model refused to the section's pinned lane, dispatched with `model` omitted. `section-haiku` is unchanged: none of its sections could be restamped. Evidence: at the commit `yarn lint:claude` exit 0 (36 agent files, 0 violations, 0 warnings, 0 notes), `yarn test:hooks` exit 0 (113 pass) and the render check exit 0. After the config repo's auditor gained its twin check the same day, the agent audit run from this repo's root reports no twin or kind finding on the four lanes.
- `[Repo]` **`knip.jsonc` no longer raises "Unable to load schema … is untrusted" in VS Code.** Marcus pasted the warning (2026-11-12). Cause: `$schema` pointed at `./node_modules/knip/schema-jsonc.json`, a wrapper whose `$ref` fetches `https://unpkg.com/knip@6/schema.json`, and VS Code refuses a schema download from a location outside `json.schemaDownload.trustedDomains`. Fix: `$schema` is now `./node_modules/knip/schema.json`, the full schema, which is local and matches the installed knip. The wrapper's only addition is allowing trailing commas, and `.prettierrc.json` already keeps `*.jsonc` free of them. Evidence: VS Code reports no diagnostics on the file after the change, and the repo's Prettier check exits 0. A `yarn knip --cache` run printed no config error in the 170 s it was given before the lead's timeout stopped it; a full `yarn lint:dead` run was not repeated.
- `[Repo]` **`sonar-project.properties` sets `sonar.python.version=3.14`.** Marcus asked which properties are unset that should be (2026-11-12). A read-only check of the installed analyzers' property keys, the repo layout and Sonar's documentation found this one: without it the Python analyzer treats the scanner helper as code that must also run on Python 2, while `ruff.toml` targets `py314`. Everything else is right to leave unset today: no tests sit inside the scanned sources, nothing produces coverage or an ESLint report, the generated bundles sit outside `sonar.sources`, and the scanner finds `1. App/tsconfig.json` on its own. Not verified: that the cloud analyzer accepts `3.14`, since no scan has run from this repo (`R20`). Two optional properties to judge after the first scan are noted on `R20`. Related, from Marcus's paste the same day: the SonarQube for IDE debug line `'JavaScript/TypeScript module configuration' skipped because one of the required properties is missing` is expected. That sensor runs only when `sonar.typescript.tsconfigPaths`, `sonar.typescript.tsconfigPath` or `sonar.eslint.reportPaths` is set (read from the installed `sonarjs.jar`), and the real JS/TS analysis runs regardless. In connected mode the editor does not use `sonar-project.properties` at all (Sonar's "Configuration overview" page).

## 2026-11-09

- `[Backend]` **Research, not started: Google Colab as the GPU test bench for the OpenCL path.** Marcus asked whether Colab could give the backend GPU acceleration. Lead's answer, from reading the code: not as the live backend, because the app calls the backend as a local HTTP server (`com.sun.net.httpserver.HttpServer` in `Main.java`). Running it on Colab would need a tunnel, a session that times out, a fresh setup every session, and possibly the free tier's rules on remote proxies (from memory, unverified). As a test bench it fits: this machine has no OpenCL (`.claude/rules/machine.md`), so no GPU change has ever been run here, and project memory `gpu-backend-successor` names "a machine with a real GPU" as the trigger to revisit JOCL. The VS Code extension `google.colab` 0.9.7 is installed (extensions folder, 2026-11-09). Its profile state was not checked. It attaches a local `.ipynb` to a Colab runtime, and Marcus signs in himself in the browser.
  - **Research first:**
    1. Does OpenCL see the NVIDIA GPU on a Colab runtime (ICD present, Aparapi finds a GPU device)?
    2. How do `backend.jar` and a sample gear file reach the VM? The repo is private, so the VM can't clone it. Options are upload through the extension or Drive. Answered by the extension's own settings (Marcus pasted them 2026-11-09): `colab.uploading` puts "Upload to Colab" on the Explorer's right-click menu for files and folders, and `colab.terminal` opens a terminal on the runtime, so the jar and gear file are uploaded and `java` runs there. The experimental `colab.serverMounting` (off) is not needed.
    3. What do the current Colab terms allow on the free tier?
  - **If all three come back yes:** a notebook that installs a JDK, runs the backend headless, sends a few optimization requests, and compares GPU and CPU results and timings. This is the first check that the GPU kernels still match the CPU damage model.
- `[Repo]` **Machine audit (`/audit-machine`), filed while the repo is on hold; nothing applied here.** Read-only `npm outdated` / `yarn outdated:java` and registry publish times. `1. App/` (Yarn): concurrently 10.0.7, jscpd 5.4.3, knip 6.44.2 and webpack-bundle-analyzer 5.4.2 are newer; sonarqube-scanner 5.1.0 and typescript-eslint 8.72.2 were under a day old at the check, so the 1-day age gate blocks them until 2026-11-10. electron-builder reads 26.18.1 installed against a `latest` tag of 26.18.0: the registry tag lags, not a downgrade. Renderer manifest (npm, `install_frontend.ps1`): axios 1.21.1, and i18next 27.1.0, a major release that was 3 hours old at the check. Maven: versions-maven-plugin 2.24.0 → 2.25.1; the maven-compiler and maven-resources 4.0.0 betas are not proposed. Apply only on Marcus's word.

## 2026-11-07

- `[Repo]` **The nine config-repo tool scripts run again, through `4. Both/2. Build/1. Scripts/config-tool.mjs`; committed on Marcus's word.** Marcus pasted `npm run lint:strict:report` failing with `MODULE_NOT_FOUND` on a literal `$CLAUDE_CONFIG_DIR` path: npm runs scripts under cmd.exe on Windows, which does not expand `$VAR`. The shim resolves `CLAUDE_CONFIG_DIR` (else `~/.claude`) through `realpath` and spawns `tools/tools/<name>`. `lint:ps`, `lint:claude`, `hooks:lint`, `lint:strict:report`, `sonar:report`, `scripts:flags`, `scripts:flags:check`, `scripts:aliases` and `scripts:aliases:check` in `1. App/package.json` now call it; `script-flags.json` was regenerated and `LINT-STRICT-REPORT.md` rewritten by the proof run. `SONAR-REPORT.md` also changed at 09:49 with no Claude command behind it (Marcus re-ran `sonar:report` after the ESLint fix to refresh it; committed with it).
- `[Repo]` **`.vscode/settings.json` `eslint.workingDirectories` is the plain string form `["1. App"]`; committed on Marcus's word.** It answers the ESLint diagnostic "Use the new !cwd form." on the old `{ "directory": "1. App" }` object.
- `[Repo]` **Deep infrastructure audit, filed.** The read-only audit of the user scope and this repo's `.claude/` (config repo `tools/docs/CONFIG LEDGER.md` → "2026-11-07 — Deep infrastructure audit run") filed 16 HIGH or MEDIUM findings here, 3 duplicate agent findings merged into them: R30 to R44 for the 2 HIGH (both verified) and 13 MEDIUM, the 14th MEDIUM as new evidence on R26, and R45 bundling the 23 LOW.

## 2026-11-06

- `[Repo]` **Patch bumps from the 2026-11-05 machine audit, committed on Marcus's "commit and push everything" (2026-11-06).** `yarn up` in `1. App/`: electron 45.2.3 with `yarn.lock`; `install_frontend.ps1`: i18next 26.7.2; `pom.xml`: versions-maven-plugin 2.24.0; `build_backend.ps1` SUCCESS and a fresh `backend.jar` (21:14). `yarn lint`, `yarn typecheck` and `yarn build` exit 0 (the dynamic-require warning in `main.dev.js` predates the change). @babel/core, dependency-cruiser and webpack-bundle-analyzer still sit behind Yarn's age gate: `R27` stays open.
- `[Repo]` **VS Code folder settings committed as `48465c0`** (`/audit-vs-setting` follow-up 1): `files.watcherExclude` and `search.exclude` keep the watcher and search out of `8. DIST/`, `1. HTML/assets/`, `release/` and `target/`; `java.test.config` carries the Testing-view JVM flags; `.claude/rules/machine.md` re-dated. The first push was refused by the auto-mode classifier and went out with this entry.

## 2026-11-02

- `[Repo]` **Both manifests bumped.** `yarn up` in `1. App/`: electron 45.2.1, eslint 10.14.0, eslint-plugin-regexp 3.3.3, globals 17.14.0, knip 6.44.1 and webpack-cli 7.3.1, with `yarn.lock`. `install_frontend.ps1` for the renderer: @electron/remote 2.1.4, i18next 26.7.1, i18next-browser-languagedetector 8.3.0, i18next-chained-backend 5.0.8, i18next-http-backend 4.0.9 and i18next-localstorage-backend 4.3.3. `yarn lint`, `yarn typecheck`, `yarn build` (main and renderer bundles compiled) and `yarn install --immutable --mode=skip-build` all exit 0. The first `yarn up` was killed by its 550 s timeout during the postinstall; `electron-builder install-app-deps` run by hand finished it, and the cause was not found (one-off). @babel/core, dependency-cruiser and webpack-bundle-analyzer stayed behind Yarn's 24 h age gate: `R27`. The Electron 45 window was not launched visually.

## 2026-11-01

- `[Repo]` **`yarn scripts:flags` writes `.claude/plans/script-flags.json`, every script with its `--flags`.** Marcus (01:27): a script in each repo that makes a JSON of the scripts with their flags. The generator is the config repo's `tools/tools/script-flags.mjs`, reached through `$CLAUDE_CONFIG_DIR` the way `lint:claude` is (Yarn's own shell expands it): each `package.json` script split into the steps it runs, each node step's entry file, its argument parser, every flag its argv code accepts with its type, header-only flags, env reads, and the Yarn line to type; `pwsh -File` steps carry their `param()` block. `yarn scripts:flags:check` reports drift and is not in a gate here. First run: 46 scripts, 15 steps scanned, 7 header-only flags, 3 forwarders. Left uncommitted for Marcus's word.
- `[Repo]` **`yarn scripts:aliases` writes one `<script>:<flag>` script per boolean flag into `1. App/package.json`.** Marcus (03:22): he runs scripts from VS Code's NPM Scripts sidebar one entry per click and wants the variations of each. The config tool `script-aliases.mjs` reads the flags JSON, places each alias after its base script and lists it in the `//script-aliases` array; `:check` reports drift. Three aliases for one script here (`scan`), since the other scripts are PowerShell, webpack or chains. The scanner behind the JSON now follows one relative `parse…Args` import and drops header placeholders and spawn literals, so the JSON is regenerated too. Order after a flag change: `scripts:flags`, `scripts:aliases`, `scripts:flags`.

## 2026-10-31

- `[Repo]` **`R15` closed: `@babel/core` 8.0.10 and knip 6.44 installed.** `yarn up` of each once it passed Yarn's 24-hour age gate; `yarn.lock` carries `@babel/generator`, `helpers`, `parser`, `traverse` and `types` to 8.0.10 with it. `yarn lint`, `yarn typecheck` and `yarn build` green on 2026-10-31 (the commit that lands this).

- `[Repo]` **`R29` closed: `yarn lint:styles` and `yarn lint:deps-graph` are green.** `yarn lint:styles:fix` added the one blank line (`2. CSS/style.css`, `comment-empty-line-before`). The import-graph lint's `not-to-unresolvable` rule now skips `5. Dev Only/LogControl.js`, and a second rule covers that file alone with `@electron/remote` exempted: `app.html` loads the file as a raw `<script>`, so Electron resolves its requires from the renderer tree, where the inner manifest declares the package. A depcruise JSON run shows the unresolved dependency's `resolved` field is the raw specifier, so the exemption is that one name and a typo there still fails. 0 errors, 4 info rows.

- `[Repo]` **`R16` narrowed: `yarn lint:ps` and `yarn lint:md` are green.** The two PSScriptAnalyzer warnings were one em dash each in comments (`install_frontend.ps1:28`, `sync-upstream-data.ps1:15`), so the BOM-less UTF-8 files tripped `PSUseBOMForUnicodeEncodedFile`; replaced with ASCII (8 files, 0 failing findings; one Information row stays). The four MD041 findings were `backend-sonnet` agent-memory notes whose frontmatter `name:` is the title: `.claude/agent-memory/.markdownlint-cli2.jsonc`, copied from the fork, tells markdownlint so (195 files, 0 issues). `yarn hooks:lint` reports 1 note and 0 warnings. `.github/` and `localization/` joined `.prettierignore` for the reasons markdownlint already skips them (Copilot-era files `R8` removes; a translated upstream README), which takes `format:check` from 118 differing files to 66.

- `[Repo]` **`yarn format:check` 869 s → 12 s, same 66 reds.** The time was Prettier's glob walk: run from `1. App` with `..` as the target, its built-in `node_modules` and `.git` prunes never match the `..`-prefixed paths, so it enumerated about 69,000 entries for 171 candidate files before `.prettierignore` filtered them. `format:base` in `1. App/package.json` now runs Prettier from the repo root with a `!` pattern per big ignored tree (about 230 entries walked), the content cache pinned under `1. App/node_modules/.cache/prettier/`; `format` and `format:check` add the mode. Measured 2026-10-31, the old shape under disk load: old 868.8 s; new 13.6 s, 56.3 s and 12.0 s; the red set is byte-identical. The `.prettierignore` header says what the prunes are and what a missing one costs.

- `[Repo]` **`R13` closed: the TypeScript language server has a tsserver to load again.** Marcus pinned the global `typescript` to 6.0.3 on
  2026-10-31 (`npm install -g typescript@6`). The global `typescript-language-server` looks for tsserver in this order (read from its own `cli.mjs`): an
  explicit `--tsserver-path`, the workspace's `node_modules/typescript/lib/tsserver.js`, then `require.resolve('typescript')` beside itself. This repo's
  root has no `node_modules` (the app's tree is under `1. App/`), so it reached the global copy, and 7.0.2 ships only `lib/tsc.js`. The global `lib/` now
  holds `tsserver.js`. Live check at the next session start. Why the global stays on 6.x: the config repo's `memory/machine-toolchain-and-updates.md`,
  "Global packages".

- `[Frontend]` **Swept the June plans in `F:/VSCode-Data/Projects` before Marcus deleted them, read-only.** Plan 2 and 3 (constants), plan 4 (optimizer tab), plan 5 (gear and optimizer
  tabs), and his `deep dive report.md` (scoring-mod display, Gear Analysis): 123 claims checked against code by four readers. Filed `F36` and `F37`. Almost everything else is fixed or stale. Lead
  rechecked what survived. Dropped two reader findings: `OFFICIAL_SpeedSets` lacking `Revenge` and `Reversal` matches the sheet's `OFFICIAL_SPEED_SETS`, and `buildItemPanel` escapes its only
  free-text field. Cosmetic or optional, no row: `ITEM_LEVEL.LEVEL_RANGE_72_84` against `SUBSTAT_ROLL_RANGES.LEVEL_RANGE_72_85`; no game-version note in `rollDivisors.js`, whose values remain
  unchecked in game; a yellow modified-substat cell highlight and a score-band heatmap in Gear Analysis, both never built. T10 was checked by one of the two readers that covered it.
- `[Frontend]` **Also swept `plan 1.md` and `Gear Basic 101.txt` in the same folder, lead read.** `plan 1.md` is a pasted Copilot log with its middle lost; the full text survives as
  `gap-analysis-plan.md` under the Copilot `memory-tool` folder in `workspaceStorage/585fe2722f55d16b88fb6488e5bca44e`. BUG-1, FEAT-1 to FEAT-4 and UX-1 to UX-3 are done in `gearAnalysisTab.js` and
  `gearScorer.js`, and no `isPhantom` exists (BUG-3). BUG-2 is `F37`. `Gear Basic 101.txt` is Marcus's copy of `epicSevenGearConstant.js`: every compared constant matches except
  `SUBSTAT_ROLL_RANGES`, where he added `LEVEL_RANGE_Otherwordly_85`, Epic only: Percent 7 to 8, Speed 3 to 5, CD 6 to 7, CC 4 to 5. The app lacks it. No score changes: the scorer reads only
  each range's maximum, and those match `LEVEL_RANGE_72_85`. Kept here so the table survives the file's delete; the values are unchecked in game.

- `[Backend]` **`B7`, `B8`, `B25`, `B42`, `B44` closed, and most of `B29`, `B36`, `B38`, `B39`, test first, jar not rebuilt.** `B42`, `B36`: `OptimizationDb.applyFilter`
  walks and records under one lock; a 200k-row race test was wrong on the old code and exact after. `B39`: format 1 or 2 with an empty first list threw `ArrayIndexOutOfBoundsException`,
  worse than the row said, and now warns and searches as format 0. `B44`: no defect, `equipItemsOnHero` never unequips; a test pins it. `B25`: the request Gson clamps a whole number past
  int range to the bound, and a fractional value still fails. `B8`: `-Xlint:all` on as warnings; a scratch javac run with Lombok gave 3 warnings (cast, rawtypes, processing), because Maven
  had nothing to recompile. `B7`: the missing-jar branch exits 1, shown on a scratch copy of the script with a fake `mvn`; the real script was not run. `B29`: `failIfNoTests`, request
  bodies at FINE, and the two `[getResultRows]` strings built only at FINE. `B38`: `10. Tests/generate-damage-parity.mjs` reproduces the fixture byte for byte. `B35` confirmed, not
  fixed. Lead reran `mvn test`: RC 0, 128 of 128; `yarn lint:spotbugs` 437; `yarn lint:java` 254, was 246; the generator reports the fixture up to date; lead read the production diff.
  Not run: the app, the GPU path, `build_backend.ps1`.
- `[Backend]` **`B32` closed, and most of `B27`, `B28`, `B39`, `B41`, test first, jar not rebuilt.** `B39`: the first-list guard now covers formats 1 to 5. With `@Timeout` the
  red run of formats 1 to 5 failed at 120 seconds and Maven ended itself; earlier, with no timeout, format 3 ran until stopped. It is not an infinite loop: "any set" fills the list with
  every set, 4-piece ones included, so 8 to 12 indices permute over 24^2 to 24^4 combinations. `getSetFormat` in `optimizerTab.js` never sends this. `B27`: progress sums only running
  executions and falls back to the most recently used; a null sort column takes the INVALID COLUMN path; a hash-less build no longer matches every other one; the 24^6 GPU index table
  is built only with the GPU on, and `canUseGpu` starts true and only falls, so a GPU machine still gets it. `B28`: the listed dead fields and methods are gone, `sampleOptimizationRequest.json`
  is loaded by two tests, and no Java or renderer source calls Destruction RageSet. `B32`: guava, commons-io and commons-collections4 removed; the shaded jar holds none of their classes.
  Also: `ItemsRequestHandler.handle` logs the throwable, and the `(long)` cast and raw `List` warnings are gone. `@Timeout` on `OptimizationRequestHandlerTest` and `SearchPruningTest`.
  Lead reran `mvn test`: RC 0, 150 of 150; `yarn lint:java` 251, was 254; `yarn lint:spotbugs` RC 0, 427, was 437; the worker's `yarn coverage:java` gave `handler` 53.8%. The GPU
  index-table test had no red run, since the old code always built the table. Lead read the production diff. Not run: the app, the GPU path, `build_backend.ps1`.
- `[Backend]` **`B43` closed, and `SpecialStats` off `B41`, test first, jar not rebuilt.** `B43`: most of the row's names were not optimizer-grid sort fields: some are
  `headerName` keys whose fields already bind, the rest belong to the client-side hero and gear grids. The one real gap was `sets`, now `OptimizationColumn.SETS`, sorted lexicographically
  on the piece-count array so identical sets group; a test binds all 37 grid sort fields through Gson. `modCount` and `property` are `sortable: false`. `SpecialStats`: 18 of 19 lines; no
  value looks wrong against the renderer, and none was checked in game. Lead reran from `mvn clean test`: RC 0, 160 of 160, 73 main files compiled by javac; `yarn lint:java` 252, the +1 being
  the new test's `TypeNameMismatch`; `yarn lint:spotbugs` RC 0, 427. The same source gave 430 on a `target/` with language-server classes, so SpotBugs counts compare only after a clean
  build. Lead read the production diff. Not run: the app, the GPU path, `build_backend.ps1`.

## 2026-10-30

- `[Backend]` **`B16`, `B17`, `B20`, `B24`, `B40`, `T7` and the `Sorter` half of `B41` fixed, test first, jar not rebuilt.** `B40`: the `OptimizationDb` result
  fields and three settings are `volatile`, `setFilteredIds` publishes the count before the flag, `getAllHeroStats` is `synchronized`. The trace found the search path safe, since
  each run builds its own `StatCalculator` before any worker starts, and found one real race: the shared calculator in `HeroesRequestHandler` is used from the unsynchronized Items
  handler. `calculateFinalStats` now holds a lock across set-up and use. `B17`: the nine columns are copied, and scores replay the hero's saved request, or a blank one, with no
  formula change. `B20` and `T7`: a null-id unit whose base name existed before the merge is that hero; `T7` was red on the old code once it scanned `Ras`. `B24`: `ItemDb.importable`
  logs each dropped item, and `mergeItems` reconciles heroes against the same list, so a hero holding a dropped item is now unequipped. The drop count is not shown in the UI. `B16`: an
  absent `op` or `storage` keeps the stored value. New `SorterTest` covers all 38 columns, with direction and comparator mutants caught. Lead reran `mvn test`: RC 0, 121 of 121;
  `yarn lint:spotbugs` 437, was 448; lead read the production diff. `yarn lint:java` per the worker 246, was 217 (about 9 `AvoidUsingVolatile`, about 16 in tests). Not run: the app, the
  GPU path, `build_backend.ps1`. Filed `B42`, `B43`, `B44`.
- `[Backend]` **Maven tools added, uncommitted: `B10` closed, Enforcer half of `B32` closed.** All four run on JDK 27.0.1. `maven-enforcer-plugin` 3.7.0 on `validate` (Maven 3.9.0+, Java 27+; proved
  to fail on `[99,)`). `versions-maven-plugin` 2.23.0: no dependency or usable plugin update, only Maven 4 betas. `spotbugs-maven-plugin` 4.10.5.0, report-only: 448 findings, 5 high, none a correctness
  bug; 284 are `PA_PUBLIC_PRIMITIVE_ATTRIBUTE` on Gson models. JaCoCo 0.8.16 in the `coverage` profile: `core` 79.5% of lines, `db` 76.0%, `handler` 38.5%, `gpu` 0%. New `yarn lint:spotbugs`, `coverage:java`,
  `outdated:java`. Surefire `argLine` now starts `@{argLine}`, with an empty default. Lead reran `mvn test`: RC 0, 101 of 101, both Enforcer rules passed; `yarn lint` RC 0. Not run: the `package` phase;
  `backend.jar` being unchanged rests on JaCoCo and SpotBugs not being bound to the default lifecycle. Filed `B40`, `B41`.
- `[Backend]` **`B37` fixed and most of `T6` done, test first, jar not rebuilt.** `Hero.computeDamageMultipliers` now resolves a stale or empty effect to the
  first option and fills missing skills, as JS does; valid names are unchanged. Sweep of 5,378 cases on 393 heroes: `crit` and `support` differences and the 393 throws all
  gone, leaving only the nine fields the CPU never reads. 20 new tests in `PassesFilterTest`, `SearchPruningTest` and `StatCalculatorTest` pin `passesFilter`, `calculateSetIndex`,
  the short-circuit, the pre-filter and Fervor with Rage, expected values worked out by hand or by brute force; 12 of 12 mutants killed; no production bug found. Lead reran
  `mvn test`: RC 0, 101 of 101. `yarn lint:java`: RC 0, 217 PMD violations, 214 before. Not run: GPU. Filed `B39`.
- `[Backend]` **`B34` fixed, test first, jar not rebuilt; multiplier parity measured.** `optimize()` now calls `publishIfStillLive` in its `finally`, so a
  run that fails after going live publishes its partial results through `OptimizationDb.publishLiveSnapshot` and the db stays usable; the failure still throws or logs.
  Red 4 of 48, green 48 of 48. Lead reran `mvn test`: RC 0, 81 of 81. `yarn lint:java`: RC 0, 214 PMD violations, 210 before. Parity: the real `damageCalc.js` in Node
  against Java over 5,378 cases on 393 heroes. All 16 fields the CPU reads match for every real option. Nine fields the CPU never reads differ, 1.0 against 0.0; the GPU
  uploads them with no use found, read only. The stale-name and partial-options shapes became `B37`. New `DamageMultipliersParityTest` pins 78 cases on 8 heroes, generator
  in `B38`. Not run: the finalize `catch` as a live run, GPU.
- `[Backend]` **`B15`, `B18`, `B19` and the round-trip half of `T6` fixed, test first, jar not rebuilt.** `OptimizationRequest` declares the 15
  dropped keys. `HeroDb.saveOptimizationRequest` copies through `SAVE_GSON`, leaving out `hero`, `items`, `boolArr`, `setPermutationIndicesPlusOne` and
  `damageMultipliers`, and now runs after every refusal in `optimizeInternal`. `applyDamageMultipliers` stops a multi-hero run wiping stored multipliers;
  `setSkillOptions` and `sanitizeHero` clear stale ones; `cachedKernelMultipliers` gates GPU kernel reuse. `_restoreNumberFields` gained the GS limits. New
  `HeroDbTest`, `OptimizationRequestWireTest`, `OptimizationRequestHandlerTest`, 18 tests, red before the fix except one added last. Lead reran: `mvn test` RC 0,
  75 of 75; `yarn lint` and `yarn typecheck` RC 0; `yarn lint:java` RC 0, 210 PMD violations, 205 before. Worker's probe, same request: single-hero 104 results
  with the same top rows; multi-hero same 104 and ranking, S columns 0 to 386 with no skill table. Reloaded hero keeps all nine probed keys, all null before.
  Behaviour changes: multi-hero runs now apply the saved filters, so item pools can shrink, and they take multipliers from Java, not the saved JS copy.
  Not run: GPU kernel reuse, an in-app hero reload, `yarn build`. Filed `F33`, `F34`, `F35`.
- `[UI]` **Buff and skill icons added, uncommitted.** 2,398 PNGs from CeciliaBot's `E7Assets-Temp` repo, with Marcus's go: `1. PNG/4. Buff` (670, plus 23 in
  `Custom`) and `5. Skill` (1,705). Each file was checked for size and PNG signature, and 0 names clash with the existing 1,763, which matters because
  `CopyAssets.js` flattens by filename. The `zhs` folders were left out. Credit to Gio and Moriyaism added to the About tab's thank-you list and all 8 locales; ko and ru
  stay in English like their neighbouring rows. Not run: `yarn copy-assets`, the app. `app.html` already fails `prettier --check` at HEAD.
- `[Backend]` **`B14`, `B21`, `B26` fixed, test first, jar not rebuilt.** `OptimizationDb.setResultHeroes` now sorts a finished run by the
  recorded sort, or `buildScore` desc when none is recorded, and drops null slots; `sort` records during a live run in both modes; `beginRun` keeps a
  cancel that lands before live start and resets a reused db; `getRows` tests `filtered`. Live snapshots with no sort also moved to `buildScore` desc,
  from priority and score, so the multi-hero live order changes. New `OptimizationDbTest`: 36 tests, 31 red before the fix. Lead reran `mvn test`: RC 0,
  57 of 57, BUILD SUCCESS. `yarn lint:java`: RC 0, 205 PMD violations, 202 before; the 3 extra are 3 `AvoidSynchronizedAtMethodLevel`, 1 `TypeNameMismatch`
  and 1 fewer `UseCollectionIsEmpty`. The worker's handler probe, old jar against javac classes, same request, 22500 of 22500 in both modes: top row
  `buildScore` legacy 226 to 522, keep-best-N 78 to 522; top 100 and null-sort first 500 now descending; `searched` after a cancel before start 22500 to 0.
  Not run: the app, the GPU path, `build_backend.ps1`. Filed `B34`, `B35`, `B36`.
- `[Backend]` **Maven and Java logs read after the audit.** The `mvn test` and PMD logs show only the Lombok `Unsafe` and PMD `auxClasspath` warnings
  (`B31`). The Java extension log for 2026-10-30 gives `B30` and new `B12` evidence. Not checked: a separate Maven extension log, because none exists in that log folder.
- `[Backend]` **`/audit-backend deep`, first run.** Four `backend-opus` shards, 83 of 83 files read; no source changed. Tools: `yarn lint:java`
  RC 0, 202 PMD violations in 23 files, no `<error>`; `mvn test` RC 0, 21 tests, BUILD SUCCESS. The 9 high findings were checked against the
  code by the lead. Filed `B14` to `B29`, `F22` to `F32`, `T6` and `T7`. New `B7` evidence: the jar path hard-codes `backend-1.0.2`, so a pom
  version bump alone takes the error branch and exits 0; the Maven zip has no checksum, and the `JAVA_HOME` message still cites JDK 25.
  Inferred, for Marcus to rule on:
  - **High:** `mergeHeroes` prunes every hero missing from a scan, with its builds and priorities, and the only guard is an all-null-id scan.
    Pruning is deliberate, so the risk is an older export, a partial capture, or a `SIX_STAR` hero whose new unit is 5-star.
  - **High, GPU, not run:** `getOrCreateKernel` reuses on hero id and format-0 only. `boolArr`, `setPermutationIndicesPlusOne`, the settings and
    the base and bonus stats stay from the first run, so a second run for that hero can use old sets and settings. Blocked by `B4`.
  - **Medium, GPU, not run:** kernels compare float stats where CPU compares truncated ones and have no `passesFilter` afterwards; no null guard
    on `dm.getRate()`; a kernel failure returns a normal partial response with no fallback (beyond `B6`).
  - **Medium:** `rollDivisors.js` `bonusMax*` omit `bonusMax*Percent`; CPU catches lose a throwing task's slice and report success; an `Error`
    at the results allocation gets no response and `api.js` has no timeout; `optimizationDbs` LRU eviction returns `""`; the server has no
    Origin, Host or token check, so a web page could POST to `localhost:8130`; `ItemDb`, `HeroDb` and `StatCalculator` are shared without a
    common lock, and only `HeroesRequestHandler.handle` is synchronized; overlapping autosaves can land an older snapshot.
  - **Low:** `getSkillValue` `SETTING_PEN_SET` off still applies `penSetOn`; `selfSpdScaling` counted twice; several carried multiplier fields
    are unused by all three formulas (none compared with the game); `rollDivisors.js` ceilings omit fixed mains; set 2 may accept a 4-piece
    set; `keepBestNLimit` past int range clamps to 1; `setSettings` can skip two settings on a throw; `mergeHeroes` with an empty equipped list
    never unequips; `skipPmdError` defaults true, so a PMD failure can exit 0 from `yarn lint:java` alone (`yarn scan` guards this);
    `lint_java.ps1` runs no compile, so type-resolved rules may report fewer hits after a clean.
    False-report candidates are all 202 PMD hits not named above: `AvoidUsingVolatile`, `ArrayIsStoredDirectly`, method-local `UseConcurrentHashMap`,
    `AvoidSynchronized*`, `AvoidInstantiatingObjectsInLoops`, `NullAssignment`, `TypeNameMismatch` on the flat `10. Tests` folder, and the style-only
    rules. Each had a stated reason in its shard's report; nothing was masked. `PassesPool` at `OptimizationRequestHandler` line 1116 is a true
    `UseConcurrentHashMap` hit. Not run: `build_backend.ps1`, jar comparison, GPU kernels, in-game value comparison, the rendered grid.
- `[Repo]` **`R28` closed: `audit-skill-wiring` exits 0 here.** The config-repo tool now knows the `-sonnet`, `-opus` and `-haiku`
  suffixes, and `tools.dirs` is set to `.claude/hooks/` and `.claude/skills/`, so the `DANGLING_TOOL` check runs. A throwaway copy with a
  bad agent name and a missing script exits 1 with both errors. The tool's remaining gaps are in the config repo's ledger.
- `[Repo]` **`R6` closed: `/audit-backend`, `/audit-frontend`, `/audit-scanner` and `/audit-ui` built.** Four thin skills share
  `.claude/skills/section-audit.md`, which also holds the contract the eight section agents read for an audit; `audit-ui` adds
  `scripts/ui-drift.mjs`. Every tool-pass command was run once for real and wrote no tracked file. `doc-reviewer` found no blocker,
  and its findings were applied, except the file-type filter it suggested for `ui-drift`. `audit-frontend` keeps `yarn build` as a gate. The skills stay hidden from the
  model. New `R28` for the wiring auditor. First results to expect: `not-to-unresolvable` on `@electron/remote` from
  `5. Dev Only/LogControl.js`, and locale key gaps from `ui-drift`.
- `[Repo]` **`guard-package-root.mjs` Sonar pass.** 12 findings on the rewrite fixed, none masked: tokenizer and `commandWords` split into
  helpers, loop-counter assignments gone, slash handling moved out of regexes, top-level await. 60 of 60 hook tests pass, and `diag-scan` reports 0.
- `[Repo]` **`R27` closed: `guard-package-root.mjs` rewritten.** It now drops heredoc bodies, splits statements, tokenizes words and
  judges each statement at its own folder (`cwd`, `cd`, `--prefix`, `--cwd`), scoped to this repo. Stays self-contained on purpose.
  New: `.claude/hooks-test/`, `yarn test:hooks`, stdin net, and `.claude/tools.config.json` `tools.testDir`. A bad payload now exits
  1, which blocks under `onFailure`. `.vscode/settings.json` gained `maven.executable.path` for the Maven extension.
- `[Repo]` **Condense pass on `overhaul-plan-2026-08` and `renderer-no-react`.** Both restructured with durable facts first; no size
  saved, because `LEDGER.md` does not hold those facts. Reviewer verdict CLEAN on both; `rewrite-doc` step skipped as the compactor
  had already reorganized them.
- `[Repo]` **`/audit-hooks` on `guard-package-root.mjs`: wiring sound, predicate weak, filed as `R27`.** One `hooks-auditor` ran about
  85 synthetic payloads; no finding above MEDIUM, nothing fails open on a crash. Unverified: PowerShell tool cwd persistence, yarn
  behaviour in the inner tree, the historical deny rate, live delivery on the PowerShell tool. Trap: any command text containing a
  guarded phrase trips this hook, so feed probes from a file.
- `[Repo]` **`/audit-memory` project tier: 13 notes corrected, two rules promoted.** Drift pass clean; promotion pass 25 of 25.
  New scoped rules `ag-grid.md` and `js-hygiene.md`; `ledger-and-fix-list` deleted, its content now in `CLAUDE.md`. The worst
  stale claim said Fervor still needed porting, though it shipped in all three paths. `CLAUDE.md` now names the two-manifests
  note by name. Unverified: pending runtime checks in `overhaul-plan-2026-08`, the `s0001`-`s0004` residue, the MS Python
  extension recipe, Npcap and Wireshark presence, the "21 tests" count. Hook candidates for `/audit-rules`: `node.selected`,
  `columnApi` and `@ag-grid-community/` tokens (`ag-grid.md`), BOM in edited JS/TS (`js-hygiene.md`).
- `[Repo]` **`Bugs/Existing Bugs.md` and `Bugs/New Bugs.md` retired, `Bugs/` gone.** `New Bugs.md` listed nothing open. The two
  deferrals in `Existing Bugs.md` moved to project memory `deliberate-deferrals`. Verified: the Electron flags, `escAttr()`, the
  `useGpu` gate. Old C1 stays deferred. Old #22 reopened as `B13`: its "near-zero value" reason assumed a GPU, and `B4` records
  no OpenCL here. The file-count and line-number figures in the old text were dropped as stale.
- `[Repo]` **Both change logs moved into this file.** `Bugs/Change Logs.md` and `Improvements/Change Logs.md`, 169 entries,
  unchanged and filed by date below, with 21 entries that carried no date under "Undated". Only their titles and the old
  history pointer were dropped. The word comparison lost `Completed`, `History` and `Logs`, all from those lines.
- `[Repo]` **`.qodo/` removed.** An empty, untracked folder. Its entries came out of `.markdownlint-cli2.jsonc`, `.prettierignore`,
  `.towerignore` and `CLAUDE.md`. If the Qodo extension is ever used again it would recreate the folder.
- `[Repo]` **`F9` closed: `DEPENDENCY-INVENTORY.md`, `app_folder_tree.csv` and `app_folder_tree_clean.csv` retired.** The inventory
  was marked superseded in June and every version in it is stale; its jar-version mismatch is gone (`build_backend.ps1` and
  `pom.xml` both say 1.0.2). The tree CSVs were 2026-08-28 listings, 13.6 MB in git, that `git ls-files` replaces. `lint:md`
  loses the 9 inventory findings.
- `[Repo]` **`sync-constants.ps1` moved to `1. Master/2. PS1/`, audited, not run.** Comparing the two sources with the app copies
  by value found drift both ways: `F20` (missing sets) and the app-only parts in `R10`, which now says to merge first. 121
  globals match. The script exits 1 on failure now and warns in its header.
- `[Repo]` **`add_rarity.py` and `heroes.csv` retired; `heroes_with_rarity.csv` moved to `2. Personal/`.** The script was a
  one-off whose input, `1. Master/2. Data/cache/herodata.json`, no longer exists. Its output is complete (no blank rarity)
  and has the same names as `heroes.csv`. Nothing reads either CSV: no tracked file, and no hit in the Hero Analyzer
  project. The app gets hero data through `heroData.js`. `lint:py:types` no longer names the script.
- `[Repo]` **`archive-copilot-customizations.ps1` and `restore-copilot-customizations.ps1` retired.** Read, not run: both only
  move Copilot files between `.github/instructions`, `.github/chatmodes` and `.github/_archive`, and nothing calls them. No
  project knowledge to keep. `.github/_archive/` itself is untouched and still under `R23`.
- `[Repo]` **`R9` closed: `compare-files.ps1` and `diff-report.txt` retired.** The report is a 2026-05-24 line-set diff of eight
  files against Fribbels' originals. The script's eight source paths all use the old flat layout and none exists now, so it
  could only print `MISSING SOURCE`. Nothing is lost: the originals stay in `2. Personal/Fribbels orginal files/` (noted in
  `vendored-css-customizations`) and the May code is in `0c432e1`. Lines removed from `R8`, `.towerignore` and `CLAUDE.md`.
- `[Repo]` **`Copilot-Processing.md` retired.** A 2026-05-31 process log with nothing to keep: its one verdict was that a
  Copilot instruction did not apply. Taken out of `R8` and `.markdownlint-cli2.jsonc`.
- `[Repo]` **`COPILOT.md` retired.** Mostly the architecture already retired with `memory-bank/`: `app/` layout, React root,
  stdin/stdout JSON to the backend (it is HTTP), `init.js`, Java 8, `Logger.log` and `_logProcessing` (no JS hits). `console.log`
  has no hits in the JS either; logging is `LogControl`. Kept: the locale-key and in-game-value conventions, now in
  `section-locations.md`. New: `F19`, from measuring the locale rule. `.markdownlint-cli2.jsonc` and `.prettierignore` lost
  their `memory-bank` and `COPILOT.md` entries. `Copilot-Processing.md`, `.github/` and `archive-copilot-customizations.ps1`
  still name these files; they go with `R8`.
- `[Repo]` **`MASTERPLAN.md` retired.** The tracked file was 0 bytes; the 380-line version from `0c432e1` was emptied by
  `c80001a` and is saved at `trashcan/MASTERPLAN-2026-05-24.md`. It names the scoring source, `2. Personal/Json Gear
Project/` (gitignored), now in `gas-archetype-scoring`. That source settled `F16` as a deliberate design and raised
  `F18`. Its comment "Neither Top Speed nor Speed: 2 groups" is out of date: the body takes exactly one group, as
  `gearScorer.js` does. Its six unchecked flows are the ones already in `U1`.
- `[Repo]` **R23: `memory-bank/tasks/` retired, which finishes `memory-bank/`.** Still live and already filed: `U5`, `U6`,
  `U7`, `F14`, `F15`, `F16`. Fixed: 15 of 16 accessibility items, `font-display`, the JNI flag. Moot: Jest, Vitest,
  TestCafe and Playwright (none in either manifest), the `e7*` plan, the ko-kr source README (its output stays under
  `R8`). Dropped as advice: the Node style items and Object Calisthenics (`Improvements/TASK007-oc-audit.md` keeps
  that text). `defer` and image dimensions stay unfiled as cosmetic in Electron; `defer` would also risk the script
  load order. The six TASK002 checks and the contrast check never recorded a result, so they moved to `U1`.
- `[Repo]` **R23: `memory-bank/projectbrief.md`, `systemPatterns.md`, `techContext.md` retired.** Stale: OCR import (it
  is a Scapy packet sniffer; only the `S2` traineddata and the `F17` stubs remain), Java 8 and 21, the React/Redux
  architecture, the `e7*` scorer files, `vm.createContext`, `autoUpdater` IPC, Jest, TestCafe, Airbnb, Jackson Jr,
  `E7_ARCHETYPE_RULES_PATH`, and every version table. The backend link is HTTP on a port the backend prints, not
  IPC. New: `F16` (a behaviour lost in the May rewrite) and `F17`. Kept: the scanner mechanism in
  `section-locations.md`, the DPS Armor reason in `gas-archetype-scoring`, the Electron flags in `packaging-model`.
  Not confirmed: tooltip sorting, stored `SpeedSet` names, the reason for the `globalThis` bridge. Possible
  duplicate rank tables stay under `F13`. `.github/instructions/memory-bank.instructions.md` still names these
  files; it goes with `R8`.
- `[Repo]` **R23: `memory-bank/activeContext.md` retired.** 24 claims checked. Kept: the `speedRollsToValue` `0: 0`
  decision, now in F13 so a dedupe does not drop it. Stale: `buildComparisonScoreTable`, `GAS_RULES_PATH`,
  `E7_ARCHETYPE_RULES_PATH`, `GEAR_SLOTS` in `archetypeScorer.js`, `ITEM_RANK` in `reforgeConstants.js` (now
  `epicSevenGearConstant.js`), the GS weights, and the 22-set count. Its e2e checklist is the six flows now in `U1`; those flows
  were not re-run here.
- `[Repo]` **R23: `memory-bank/progress.md` retired.** 32 claims checked, nothing new to keep: dated May smoke
  tests, and facts now in code or memory. Stale: Electron 42, React, `e7Constants.js` and `e7Scorer.js` (now
  `7. Gear Analysis Tab/`), the auto-updater. Corrected: `New Improvements.md` said TASK003 had none applied
  (15 of 16 are; the last is `U5`) and TASK004 is moot on JDK 27. `jdk25-migration-fixes` no longer says the
  backend runs on JDK 25. `memory-bank/tasks/` has its own files, not yet audited.
- `[Repo]` **R23: `memory-bank/# Code Citations.md` retired.** Every citation in this 2026-05-31 Copilot audit
  was checked against current code. Fixed since: nearly all the accessibility citations, the Java 21 to 25
  items, `font-display`. Still live: U5, F15, U7. New: F14, a side effect of the Citation 4 fix, and
  U6, a table added after the audit. Copilot-instruction sections and Object Calisthenics advice dropped: not
  project rules. Left unfiled as cosmetic in Electron: `defer` on local scripts, image `width`/`height`.
  Stat field names as JSON keys between Java and the renderer: derivable from the code, not kept.
  `OptimizationRequestHandler.java` is large; whether to split it is for the backend section dive.
- `[Repo]` **R23: `memory-bank/productContext.md` retired.** 25 claims checked. Kept: the GAS name and its
  personal Google Sheets origin (project memory `gas-archetype-scoring`), and the `plainStats` duplicate
  (F13). Stale and dropped: React 19, Electron 42, "all constants centralized", and "6 substats" (E7 gear
  has 4). Not confirmed, and code-derivable if needed: scoring at import time, and archetype min-score or
  quick controls in the gear tab; only the `archetypeGroupFilter` dropdown was found.
- `[Repo]` **R24 closed: `yarn scan`.** `ScanReport.mjs` runs the 10 report-only checks one at a time and
  writes `SCAN-REPORT.md`, counts per tool and rule. A check that cannot run, times out or gives output
  that does not parse shows as FAILED or TIMEOUT with `n/a`, never zero, and `scan` then exits 1. A probe
  proved all three paths. First run: all 10 ran, in about a minute. New file: adds 35 `checkJs` errors, so
  F10 is now 6,032. `lint:strict` rose from 936 to 939, cause not confirmed.
  The one `lint:deps-graph` error is a false report: `LogControl.js` requires `@electron/remote`, which is
  in the inner manifest and loads at runtime in a raw `<script>`; depcruise only looks from `1. App`.
- `[Backend]` **B9 closed: `yarn lint:java`.** Report-only PMD through `lint_java.ps1`, with
  `pmd-ruleset.xml` (bestpractices, errorprone, multithreading, performance). maven-pmd-plugin 3.28.0
  bundles PMD 7.17.0, which has no Java 27 grammar, so the pom overrides PMD to 7.29.0. It is bound to
  no phase, so `build_backend.ps1` does not run it. First run: 202 findings in 23 files, 0 parse errors,
  none from the junction paths, none triaged. The report is `target/pmd.xml`, which `mvn clean` removes.
  Maven 3.9.16 had no references and moved to `trashcan/`.
- `[Scanner]` **S6 closed: `yarn lint:py`.** Report-only Ruff with a root `ruff.toml`, plus
  `yarn lint:py:types` for mypy. `.flake8` moved to `trashcan/`; only its line length carried over.
  First run: 7 findings (no `S` or `B`), mypy clean, both over the 2 tracked Python files.
- `[Backend]` **B12 closed: the Java editor compiles the whole backend.** It compiled only `Main.java`,
  so backend classes had no real diagnostics. The eight `com/fribbels` links were already junctions (Git
  Bash shows them as symlinks), and the language server reads a junction as a file (inferred). Flipped
  them: `com/fribbels/<package>` are real, `1. Core` to `8. GPU` are junctions. git sees no change, so
  the flip exists only on this machine. The 10:43 editor rebuild then wrote 111 classes across all
  eight packages. `com.fribbels.Main` no longer resolved from `0. Main`, so `Main.java` moved to
  `com/fribbels/` and `0. Main` is gone. `build_backend.ps1`: 73 sources, 21 of 21 tests. Diagnostics now
  show zero backend errors plus real warnings (null safety, unused fields) for the backend section dive.
  The URI log noise stays open as B12.

- `[Repo]` **Lint scripts renamed and report scripts added (R17, R19).** `lint-fix`, `lint-styles` and
  `lint-styles-fix` are now `lint:fix`, `lint:styles`, `lint:styles:fix`; `lint:dead`, `lint:deps-graph` and `lint:dupes` run knip, dependency-cruiser and jscpd.
- `[Repo]` **Config audit: nothing hides a problem now.** `/audit-fix` over every config, read against
  the installed tools. Fixed: `lint-fix` and `lint-styles-fix` ran nothing and exited 0 (`yarn --silent`
  is invalid in Yarn 4); `prestart` never ran (no `prestart` in Yarn 4's bundle), so `start` now builds
  first; `.prettierignore` missed `translation.missing.json`; `.markdownlint-cli2.jsonc` read
  `.remember/` and could not resolve its `extends` from VS Code. Removed dead ignores and globs, and the
  bare `report/` ignore that could have hidden a future folder. Dead `codeQL`, `kilo-code` and nodemon
  keys left `.vscode/settings.json`; `eslint.workingDirectories`, `probe` and `validate` were added so
  ESLint stops failing on Markdown. `lint:strict` now turns `no-undef`, full `no-unused-vars` and
  `no-empty` back on, 577 to 936 warnings, and uses Node 24 rules for `5. Dev Only`.
  `yarn typecheck:strict:report` is new: 5,997 errors the passing gate does not show (F10). Kept on
  purpose: `endOfLine: auto`, because `sync-upstream-data.ps1` writes CRLF; the chat settings in
  `.vscode/settings.json`, which are personal but harmless. knip ignores only the four packages webpack
  names by string; other noise stays in reports to be judged case by case (Marcus).
- `[Backend]` **B3 closed: `pom.xml` moved to `1. Source/`.** The redhat.java `.project` and `.classpath`
  in its workspace storage prove the cause: m2e turned each pom path outside `3. XML/` into a linked
  folder, or rebuilt the absolute path as real folders. Those deep folders also made git print "Filename
  too long". Deleting them could not last, so the pom moved and its `..` paths went; `build_backend.ps1`
  and the docs followed. Build passes: 21 tests, fresh `backend.jar`. `3. XML/`, `.vscode/explaininh`,
  `.vscode/Apptree.md` and the empty root `2. Frontend/` are in `trashcan/config-audit-2026-10-30/`.
  Whether a Java LS clean keeps the folders away is B12. The moved `bin/pom.xml` then failed import as a
  duplicate project (redhat.java log, 09:55), so `java.import.exclusions` in
  `Poge7optimizer.code-workspace` now skips `trashcan/`; that setting is window-scoped, so a multi-root
  workspace ignores it in `.vscode/settings.json`.
- `[Repo]` **Report-tool configs added (R3).** `.editorconfig`, `.markdownlint-cli2.jsonc`, `knip.json`,
  `.dependency-cruiser.cjs`, `.jscpd.json` and `sonar-project.properties`, with their packages; `.gitignore`
  merged. `.gitattributes` already matched. `.remarkrc.mjs` skipped as adding nothing here. Marcus asked for
  `jsconfig.json` and `jsconfig.strict.json` too; `lint:strict` now takes type info from the strict one, still
  577 warnings. `yarn lint:strict:report` writes `.claude/plans/LINT-STRICT-REPORT.md` with the config repo's
  `lint-strict-report.mjs`. Sonar config leaves Java out until a Java scan is wanted. knip 6.43 is the newest the age gate
  allowed. Lead's run: lint, typecheck and build exit 0; Prettier lists the same 76 files with and without
  `.editorconfig`, so it changes no formatting.
- `[Repo]` **Prettier config moved to the root, permissions trimmed.** `.prettierrc.json` matches the config
  repo (width 100, was 80) and replaces the `prettier` block in `1. App/package.json`. `.prettierignore` moved
  to the root with unprefixed patterns, tested from both folders; `lint-styles` now names `2. CSS/`
  directly. It exits 2 on one existing error (U3). Marcus removed the project `ask` and `deny` rules himself
  because the auto mode classifier refused the edit; `guard-git-publish.mjs` asks on force-push. Added an
  ignored root `trashcan/`.
- `[Frontend]` **Strict lint added (R14).** `yarn lint:strict` is report-only: 577 warnings, 0 errors, exit 0.
  Top rules: `no-floating-promises` 222, `no-unnecessary-condition` 161, `no-misused-promises` 73,
  `require-await` 45, `require-atomic-updates` 20. `regexp/no-super-linear-move` 6 and
  `regexp/no-dupe-characters-character-class` 4 are unverified leads. The export demotes every rule to
  `warn`, because the regexp and promise presets ship `error` rules. `yarn lint`, `yarn typecheck` and
  `yarn build` exit 0 in the lead's own run. First `frontend-sonnet` run; its agent memory write worked
  with no prompt.
- `[Repo]` **Agent audit, project roster.** Gates clean on 30 files; 9 project agents audited, 21 user-scope
  agents gate-only. Nine small fixes applied, including one broken rule path in the UI agents and
  `yarn typecheck` in the scanner and UI gates. Gates clean afterwards. Correction: git holds one blob under two index entries for files under `com/`,
  not separate blobs, and `0. Main` and `10. Tests` have a single path.
- `[Repo]` **Project agents built with `/forge`.** Sonnet and Opus agents for backend, frontend, scanner
  and UI, plus `section-haiku`. Audit: 0 violations. Advisor is Fable through user-scope `advisorModel`,
  not per agent. Section agents use `memory: project` and read their twin's notes. New agents needed
  `/reload-plugins` to become spawnable. Two test runs returned their contracted format: B3 diagnosis
  and the R8 inventory, which also found the tracked `Copilot-Processing.md`. Both ran before memory,
  effort pins and the scouting change, so memory writes are untested. The old `.claude/agents/README.md`
  placeholder was removed. Effort is pinned per agent. Scouts are `section-haiku` and the global
  `sonnet-researcher`. A review of `backend-opus` corrected the build gate, the before-and-after run,
  GPU reporting, `com/` commit staging and path anchoring. No Opus 4.8 pairs: a subagent gets no
  automatic fallback, so after a cyber refusal the lead uses `opus-worker-opus48`.
- `[Scanner]` **Rescan confirmed at 07:38.** With local cache on and the 5★ filter, the saved database
  holds 400 heroes and 3,780 items, none at level 0. Moro was named by code; only the four `s000N`
  story units were dropped; nothing pruned; no errors.
- `[Scanner]` **Set and image audit against the 07:09 scan.** All 24 set codes across 3,780 items map
  to known sets with icons, and all 1,179 hero image references exist locally. Rex's set-related code
  has not changed since the August sync. New gear code `ecs28` (3 items) came back level 0 and is
  fixed to 88 by `tryFixUnknownLevel88`, matching every other `ecs` item. Artifact icons load from
  Smilegate's site, not local files. Backend (21 tests) and frontend rebuilt at 07:33, RC 0.
- `[Frontend]` **Item locator ported from Rex's `4932fd3` (merged in `de27c65`).** The game's inventory
  order changed, so the locator now sorts by final substat value (`augmentedStats`) instead of summing
  `op` rolls. The fix was only on `feat/offline`, not `main`. Lint and typecheck pass; positions not
  yet compared with the game.
- `[Scanner]` **400 heroes in game, 395 in the app.** Five heroes are missing because Rex's
  `herodata.json` stops at 388 entries and lacks them. The scan export holds 399 units. `c2187` was
  dropped by `convertUnits` (no name, no hero data). Haru `c1192`, Renoa `c1193` and two Mei Lin
  `c1191` came back named, but the default Optimizer import filter only adds names already in the
  database, so `mergeHeroes` skipped them with no message. Bunny Girl Great Detective Moro appears in
  the game screenshot and not in the scan under that name, so `c2187` is probably that hero
  (inferred). The same import pruned 8 duplicate `#N` heroes whose ids were not in the scan.
  Correction: Rex had already published them on `e7-data-291fabdab9f046be8fb6870bddf5bed0`, commit
  `b5a42709`, which is 3 commits ahead of `main`. `sync-upstream-data.ps1` gained `-DataRef`; synced
  393 heroes and 13 images, and every code in the scan export now has data, confirming `c2187` as
  Moro. The app needs the local cache setting on, or a changed `main` can overwrite this data.
- `[Backend]` **First app run of the search on JDK 27 and Electron 45.** At 06:50 a CPU run for 491,438,350
  permutations was stopped by Marcus after 8.9 s: 11,446,471 searched, 3,913,805 matches, best 2,000,000 kept,
  result rows returned and sorted. No error, exception or JVM warning in `latest.log`. The earlier
  abort at 06:47 was the 1,000,000,000,000 limit (F5), not the update. A full run to completion has
  not been seen in the app yet. This closes R1, B1 and B2; the lead's last backend build passed all
  21 tests.
- `[Repo]` **Dev launch failed: `Cannot find module E:\Node\node_modules\corepack\dist\yarn.js`.**
  Node 26 no longer ships corepack, and the `yarn` shim in `Roaming\npm` still pointed at it. Fixed
  by Marcus running `npm install -g corepack` and `corepack enable`. The first dev compile sits
  silent after `CopyAssets`; the dev server was listening on 1212 by then, so that pause was not a
  hang.
- `[Repo]` **Project settings.** `Bash` permission rules do not restrict the PowerShell tool, so the
  push prompt and force-push deny were bypassable there. Added `PowerShell` twins, force-push rules
  with the flag after the branch, and `onFailure: block` on the package guard. Not committed.
- `[Repo]` **Lead acceptance of the update work.** Diffs reviewed. `yarn lint`, `yarn typecheck` and
  `yarn build` all exited 0 on the combined tree; the build has one `Critical dependency` warning in
  the main bundle, not yet compared with earlier builds. `electron-builder --dir` passed in the
  worker's run. The Java results above were not re-run by the lead. Electron 45.1.0 embeds Node
  24.22.1 and Chromium 156. `yarn npm audit --severity high` was clean for the outer tree; the inner
  npm install reported one high-severity advisory, not identified because that tree has no lockfile.
  `@babel/core` held at 8.0.9 until 8.0.10 passes Yarn's 24-hour age gate.
- `[Repo]` **Node declarations.** Marcus moved `@types/node` to ^26.6.6; `engines.node` is now `>=26`
  and `.nvmrc` is 26. Electron 45 still embeds Node 24.22.1, so these types can show Node 26 APIs the
  main process lacks. `yarn typecheck` and `yarn lint` exit 0 after the bump.
- `[Frontend]` **Renderer "1 high" advisory fixed.** Installed `follow-redirects` 1.16.0 was affected
  by GHSA-q3jh-wrc6-jgq8. `install_frontend.ps1` never moved it because npm keeps to the hidden
  `node_modules/.package-lock.json`. `npm update` of it and `@babel/runtime`, followed by the
  installer, reached 1.16.2 and 7.29.10, and npm reports 0 vulnerabilities. Every direct dependency in
  the renderer manifest is still used.
- `[Repo]` **Chain Log problems, session `cf0e8d69`.** 130 errors and 108 warnings. Hook slowness
  tracked the heavy worker load: `effort-cache.mjs` averaged 1.7 s and peaked at 104 s,
  `pre-shell-guards.mjs` peaked at 58 s, and 43 event-loop stalls were logged. At 10:59 UTC the 10 s
  limit on `guard-package-root.mjs` expired and `onFailure: block` stopped a worker's command, so the
  limit is now 30 s. `config-tools` dropped at 10:30 UTC with `CONNECT_TIMEOUT`. Also seen, not from
  this repo: `claude-artifacts` 404, `runpod`, `novita` and `atlascloud` startup timeouts, three
  `thread_not_found` API errors, stream stalls and resets.
- `[UI]` **`launch.json` pointed at the repo root,** which has no `node_modules`. Paths moved to
  `1. App`; `START_HOT`, `NODE_ENV` and an `ELECTRON_RUN_AS_NODE` clear added. Not run yet (U2).
- `[Backend]` **JDK 27 move, reported by the worker, lead acceptance pending (B1).** 21 tests pass.
  Real CPU optimization of 179,159,040 combinations gave the same counts and top row as the old jar
  on JDK 25. Lombok 1.18.48 is required (1.18.46 fails with an `EndPosTable` error). `final` removed
  from 10 Gson-bound fields for JEP 500, chosen over a JVM flag that stops JDK 25 from starting.
  `sun.misc.Unsafe` still defaults to `warn` on 27.0.1, so the "throws on 26" prediction was wrong.
- `[Backend]` **Maven and `pom.xml` bumps, reported by the worker, lead acceptance pending (B2).**
  Maven 3.10.0, gson 2.15.0, guava 33.7.2-jre, commons-collections4 4.6.0, commons-lang3 3.21.0,
  junit 6.1.3, compiler plugin 3.16.0, surefire 3.6.1; none held. 21 tests pass and the optimization
  matches the JDK 27 run exactly. A round trip of 399 heroes and 3,398 items matched the pre-bump jar
  apart from `duplicateId` values, which also change between two runs of the same jar. The
  auto-download branch of `build_backend.ps1` was not run; its URL and checksum were checked.
- `[Backend]` **GPU, reported by the worker (B4).** No `OpenCL.dll` on this machine, so it runs on
  CPU with no false popup. Separately, `ClassModel.getEntrypoint` throws `Sanity check, we seem to
have >20 iterations collapsing logical expression` on both kernels on JDK 25 and 27, so this
  predates the JDK move.
- `[Backend]` **Stray folders in `3. XML/`** appeared at 05:22 on 2026-10-30, before the first
  worker build. Cause unconfirmed; `pom.xml` has `<directory>../target</directory>` (B3).
- `[Scanner]` **Toolchain check.** Python 3.14.10, scapy 2.8.0 (latest), Npcap service running.
- `[Repo]` **Sessions.** Older transcripts for this repo are gone, most likely removed by
  `cleanupPeriodDays: 30`. Inferred from dates; no deletion log entry was found.

## 2026-06-21

### Live preview stayed blank during a run (CPU path) — 2026-06-21

**Symptom:** during a scan-all the live result grid stayed empty the whole run, even though backend
live-streaming worked (`getResultRows` returned `heroStats 500 / maximum 2000000`). User confirmed
fixed on-screen.

**Root cause:** `updateProgress` hard-`purgeInfiniteCache()`'d the grid every 500ms, but on the CPU
path each backend refill (`getResultRows` full-sorts the up-to-2M `TopNResults` heap on a saturated
CPU) lands only every 3-5s → grid purged ~10× faster than it could refill → perpetually blank. (The
fast GPU path refilled quickly enough to hide it; user is Intel-only, so always on the CPU path.)

**Fix:** stop purge-refreshing mid-run. Instead feed in-memory top-N snapshots via the same restored-
source path Quick-Cancel uses — no purge-blank, previous snapshot stays visible while the next loads.

- `optimizerGrid.js`: added `updateRestoredSnapshot(rows, maximum)` (swaps `_restoredRows`/`_restoredMaximum`,
  bumps `_restoredEpoch`, clears sort cache, `refreshInfiniteCache()` — no purge).
- `optimizerTab.js`: replaced the 500ms `OptimizerGrid.refresh()` purge block with an in-flight-guarded
  (`_liveSnapshotInFlight`) `Api.getBestSoFar(execId)` poll throttled to ≥1s; first hit → `setRestoredSource`,
  subsequent → `updateRestoredSnapshot`; guarded on `progressTimer` + `execId === currentExecutionId`.
  Self-paces to whatever rate the CPU produces. On completion the existing handler clears the restored
  source and loads the full sorted paged set (fast — CPU free post-run). One-shot post-bonus-edit
  `OptimizerGrid.refresh()` at optimizerTab.js kept intentionally.

Renderer-bundled (renderer.dev.js) — needs relaunch. `node --check` + ESLint clean on both files.

### Centralized ALL logging through `5. Dev Only/LogControl.js` — 2026-06-21

Made LogControl.js the single switchboard for every console-logging surface in the app (renderer,
Java backend, Electron main, build scripts, Python scanner), so a dev turns logging on/off from one
file. Big refactor; all builds green.

**Central `Log` utility** (in LogControl.js, loaded first by app.html): defines `globalThis.Log`
(`debug/info/warn/error` + `trace/table/group*` + channels `api`/`backendStderr`/`liveGrid`). Each
method re-reads its flag (`window.__optDebug`, `__logInfo/__logWarn/__logError`, `API_DEBUG`,
`__backendStderrLog`, `__liveGridLog`) at call time, so flags still flip live in DevTools. Captures
the NATIVE console up front (the one file allowed to touch `console.*`) → no logger recursion.
`Log.error` folds in the old inputHandler `console.error` monkey-patch: console echo is gated by
`__logError`, the benign port-check line is skipped, and the `Notifier.error` popup for a REAL error
ALWAYS fires (popups are error handling, not log verbosity). Editable `FLAGS` block at the top;
`backendJavaLevel` controls the backend.

**Renderer migration:** replaced all ~148 `console.*` calls with `Log.*` across 29 files; deleted the
11 duplicated `_optDbg` helpers (calls → `Log.debug`); cleaned the 11 now-stale logger comments.
Watch-list handled by hand: api.js per-call → `Log.api`, its invalid-rows log → `Log.warn` (no popup);
subprocess.js `[Java]` → `Log.backendStderr`; optimizerGrid `[getRows LIVE]` → `Log.liveGrid`,
`Aggregated` → `Log.debug`, kept the expensive bscr-recompute guard (its catch → `Log.warn`);
itemAugmenter notices → `Log.info`. Removed the `console.error` override in inputHandler.js. `no-undef`
is off so bare `Log` needs no `/* global */`. ESLint exit 0; 0 residual `console.*`/`_optDbg`.

**Backend Java:** `Main.java` reads `-Dcom.fribbels.level` (default INFO) → sets the `com.fribbels`
logger level AND lowers the root ConsoleHandler threshold so FINE actually emits (the JUL gotcha);
aparapi stays pinned SEVERE. `subprocess.js` passes `-Dcom.fribbels.level=<LEVEL>` (validated JUL
token, only when ≠ INFO) from `globalThis.__backendJavaLevel`. Rebuilt jar (BUILD SUCCESS, 10/10
tests); FINE-flag startup smoke test clean. Backend level change needs an app restart.

**Separate processes (env-var hooks, set in `start-dev.bat`, documented in LogControl header):**
main.dev.js electron-log level ← `E7_MAIN_LOG_LEVEL`; build scripts (CopyAssets, regen) + webpack
"Starting Main Process" routine chatter ← `E7_BUILD_QUIET` (errors/warnings still show); scanner.py
optional `_dbg()` to **stderr only** ← `E7_SCANNER_DEBUG` (stdout is the data protocol).

**Verified:** `yarn build` (renderer+main) green, backend BUILD SUCCESS + 10/10 + FINE smoke test,
ESLint/node --check/py_compile all clean. **Residual (manual, needs the running GUI):** confirm each
flag toggles its output live, and that `backendJavaLevel:'FINE'` surfaces `[getResultRows]`/GPU traces
after a restart. All flags default ON (mid-debug of the live-preview issue) — set false for a quiet
console.

### `DEPENDENCY-INVENTORY.md` — marked SUPERSEDED (historical snapshot) — 2026-06-21

The repo-root `DEPENDENCY-INVENTORY.md` is a frozen 2026-06-16 snapshot taken mid-modernization (manifests
still full of alpha/beta/rc/canary pins). Rather than a full table regen or deletion, added a prominent
**⛔ SUPERSEDED** banner at the top that: flags the versions as stale, calls out the big drifts (pre-release
pins → latest stable; React/Redux/Jest/enzyme/testcafe stack removed; Java 21→25; Maven 3.8.8→3.9.16;
build_backend.ps1 no longer uses the redhat.java JDK and now runs tests; renderer manifest relocated +
electron-builder `build` config rewritten), and points to the **live sources of truth**
(`1. App/package.json`, `2. Frontend/1. Source/package.json`, `pom.xml`, `build_backend.ps1`) plus the
`project_modernization_2026` memory and this changelog. Kept as historical reference only — a fresh
inventory should be generated from the live manifests, not patched from the stale tables. This was the last
open item in New Bugs.md → **the audit backlog is now clear.** Found 2026-06-20; resolved 2026-06-21.

### Optimizer-tab optional refactors IMP-1 / IMP-3 / OPT-2 / OPT-4 — 2026-06-21

Behavior-preserving cleanups in `optimizerTab.js` + `multiOptimizerTab.js` (both syntax-checked and
ESLint-clean afterward). These are `<script src>`-loaded globals, not in the webpack graph, so verification
was node --check + ESLint + behavior-equivalence analysis (no functional GUI test available).

- **IMP-1** (`loadPreviousHeroFilters`) — replaced ~280 lines of hand-written `$(#id${index}).val(...)`
  restores with two table-driven loops. The (id, key) pairs were extracted **programmatically** from the
  live source (90 number + 8 rank + 1 scale = 99, matching the 99 `.val(` calls exactly) to eliminate
  transcription risk; order is irrelevant since each sets a distinct element from the unchanged request.
  The 8 core-stat Min/Max limits keep an explicit `[id, key]` pair (id ≠ key: `#inputMin<Stat>Limit` ←
  `input<Stat>MinLimit`); the rest are bare strings (id === key). Also: the 6-checkbox block was a
  byte-identical copy of the **dead** `_applyRequestCheckboxes` helper — table-ized that helper and made
  `loadPreviousHeroFilters` call it (removing the duplicate + the now-unused local `optimizerSettings`).
- **IMP-3** — extracted the duplicated artifact-stat math into `_attachArtifactStats(hero)`, called from
  both `_attachHeroAndArtifact` (filter path, freshly fetched hero) and the inline block in
  `submitOptimizationRequest`. The old `+=` (helper) vs `=` (inline) divergence is moot — both zero-init
  first, so the canonical `=` form preserves behavior; consolidating also removes the noted double-count
  footgun.
- **OPT-2** (`applyMustHaveSubstatFilter`) — replaced the O(6n) per-slot `items.some(...)` scan with a
  single O(n) pass. `slotHasStat` is pre-seeded to `false` for the six slots and updated via
  `slotHasStat[item.gear] === false` so an unexpected gear type is ignored and still passes freely later —
  exactly as the old per-slot scan (which only considered those six slots) did.
- **OPT-4** (`multiOptimizerTab.getDataSource.getRows`) — added request **coalescing**: a per-data-source
  `Map` keyed by `startRow|endRow|sortColumn|sortOrder|spdEffWeight|executionId`. Concurrent identical
  requests (AG-Grid can re-fire a block on rapid refresh/sort) now share one backend call; every queued
  `params` still gets its success/fail callback (honors AG-Grid's contract — a dropped callback would spin
  the grid forever), and the `executionId` in the key pins the result set so a coalesced caller can't get
  stale data.

### Backend DTO contract pass — removed 2 unread fields (`Request.requestType`, `OptimizationRequest.inputSets`) — 2026-06-21

**What:** dropped two DTO fields the Java backend never reads (frontend keeps sending the JSON keys; Gson silently
ignores unknown keys, so the wire contract is unchanged and no frontend change was needed).

- **`Request.requestType`** (`model/Request.java`) — written by the frontend from 3 call sites; its only backend reader
  was the long-removed `handleSpecificRequest` dispatcher. Removing it left `Request` **empty**, but it stays as a class:
  it's the common supertype + generic bound of `RequestHandler.parseRequest` (`<T extends Request>`) for ~24 request
  DTOs. Also dropped the now-useless `@Getter`/`@ToString` (+ imports) and added a doc comment so nobody deletes the
  empty base.
- **`OptimizationRequest.inputSets`** (`request/OptimizationRequest.java`, `List<List<Set>>`) — the backend reads only
  the flat `inputSetsOne/Two/Three`. **Verified safe against the round-trip concern:** `inputSets` is a pure frontend
  aggregate, always rebuilt locally from `setFilters.sets` in `getOptimizationRequestParams` (optimizerTab.js:2536-2539,
  same source as the three sub-fields) and reconstructed from them by the `applyItemFilters` guard (2147) if absent;
  filter presets store the request client-side in localStorage. No path depends on the backend **echoing** `inputSets`
  back, so removing the field can't reset a user's saved set filters. Left a comment in its place.

**Left intact:** `Item.heroName` — re-confirmed **alive** (read by gearAnalysisTab.js:429/452/453/818/966, built in
item.js:11, serialized in itemSerializer.js:49, carried by backend `Item.java:54` across the item-DB round-trip). Do
NOT remove.

**Verified:** `build_backend.ps1` → `mvn clean package` **BUILD SUCCESS**, tests **10/10 green** (BuildScoreRankingTest
7 + MergeItemsTest 3), `backend.jar` redeployed to `1. Master/3. Jar/`. Found 2026-06-20; fixed/verified 2026-06-21.

### `package.json` `build` config — rewrote electron-builder packaging for the numbered-folder reorg — 2026-06-21

**Problem:** the `build.files` array still listed pre-reorg flat paths (`dist/`, `app.html`, `css/`, `assets/`, `js/`,
`locales/`, `main.prod.js`) — none of which exist at the `1. App` root post-reorg — so `electron-builder` would bundle
empty/wrong paths. Two further latent packaging bugs surfaced during the fix: `extraResources` pointed at the **missing**
`2. Frontend/2. Icons/**` dir (would have _errored_ electron-builder with "source not found"), and the install-dir
runtime resources read by `files.js` (scanner `.py`, `6. JSON` cache) were not in `extraFiles`.

**Key architectural fact (why it was more than a glob swap):** the app is **asar-aware on purpose** — `files.js`
branches on `__dirname.includes('app.asar')` and reads the jar / locales / scanner / cache from **next to the exe**
(`path.dirname(getPath('exe'))`), while `main.dev.js` (the packaged entry; NODE_ENV unset → `appRoot = ../..` = asar
root) loads `1. HTML/app.html` + the `8. DIST` preload from **inside** the asar, and `app.html` in turn `require()`s
`../renderer.dev.js` and `<script>`-loads `../4. JS`, `../2. CSS`, `../node_modules` via asar-relative paths. So the
fix had to split runtime files correctly across `files` (→ asar) vs `extraFiles` (→ install dir), and keep asar
**enabled** (default). `main` stays `./5. Dev Only/main.dev.js` — it works as both the dev `electron .` entry and the
packaged entry, so no dev-launch breakage.

**Changes (`1. App/package.json` `build`):**

- `files` → asar layout: `package.json`, `node_modules/**`, `5. Dev Only/main.dev.js`,
  `2. Frontend/1. Source/{package.json, main.prod.js, renderer.dev.js, 1. HTML/**, 2. CSS/**, 3. ASSETS/**, 4. JS/**,

8. DIST/**, node_modules/**}`.

- `extraFiles` → `1. Master/3. Jar/**`, `2. Frontend/1. Source/6. JSON/**` (locales + cache),
  `2. Frontend/1. Source/7. PY/**` (scanner).
- `extraResources` → `{ from: "2. Frontend/1. Source/1. HTML/assets", to: "resources" }` (was the missing Icons dir).

**Verified:** `yarn build` green (confirms the chalk/rimraf build-script fixes too). `electron-builder build --dir`
**succeeded** (Electron 42.4.1 → `release/win-unpacked/PogE7Optimizer.exe`). Asar inspection confirmed all runtime
paths present incl. the **nested renderer `node_modules`** (9636 entries — `@electron/remote` with `main/index.js`,
`update-electron-app`, i18next, multiple-select, tippy, rangeslider) and root `electron-log`/`electron-updater`;
`extraFiles` (backend.jar, locales, cache, scanner.py) landed next to the exe; `extraResources` icons under
`resources/resources/`. **Residual (manual, can't verify headless):** launching the packaged GUI + a GPU optimization
run, and the full NSIS installer (`yarn package`) click-through. **Known cosmetic gap:** no app/window icon (no `.ico`
and no `icon.png`; `directories.buildResources` `2. Frontend/2. Icons` is absent → electron-builder falls back to the
default Electron icon). Found 2026-06-20; fixed/verified 2026-06-21.

### `ItemsRequestHandler.mergeItems` — fixed silent item loss on stat-twin scan (+ regression tests) — 2026-06-21

**Bug (data loss):** `getHash()` excludes ingameId, and the ingameId-match branch left the matched existing item in
the hash index while the hash branch merged purely by hash. So a scan containing N1 (re-scan of existing item E, by
ingameId) and N2 (a **distinct** piece with identical stats but its own ingameId) mapped **both** to E → `setItems`
id-dedup dropped N2 → **the user silently lost a real gear piece.** Proven with a failing test (`expected 2 but was 1`).

**Fix** (`mergeItems` hash branch): instead of blindly taking `matchingItems.remove(0)`, pick the first hash-candidate
that isn't _provably a different_ physical item — skip a candidate whose **non-null** ingameId differs from the new
item's non-null ingameId. A null ingameId on either side stays ambiguous (same-item re-report) and still merges by
hash, so the common cases are unchanged. Chosen over "remove E from the hash index on ingameId match", which would
have **regressed** same-item-rescanned-twice into a duplicate.

**Regression tests** — new `10. Tests/MergeItemsTest.java` (3 tests), now that the suite runs:
`distinctStatTwinWithItsOwnIngameId_isNotDropped` (the repro — failed pre-fix, passes post-fix),
`sameItemReportedTwice_collapsesToOne`, `sameItemReportedWithNullIngameId_collapsesToOne`. Full suite **10/10 green**.

**Verified + deployed:** `build_backend.ps1` → tests pass + jar packaged + **redeployed** to `1. Master\3. Jar\backend.jar`,
BUILD SUCCESS. Resolves the long-deferred `mergeItems` New Bugs item (the prior audits couldn't produce a repro because
the trigger is narrow — two _distinct_ pieces sharing identical hashable stats, common only for low-investment gear).

### `optimizerGrid.js` — live JS bscr re-stamp in restored-results mode — 2026-06-21

Product call: **live JS re-stamp** (chosen over leave-as-is). Previously, editing a target/rank/scale after loading
cached results didn't update `bscr` or the sort until the next backend run (the bscr depends on those via
`calculateBuildScore`'s `rankFactor`, but restored mode never recomputed it). Now it re-stamps + re-sorts live using
the JS `calculateBuildScore` (an approximation of the backend score).

- `stampBuildScore(rows, force)` — new `force` param; when set, recompute bscr from the current targets even if a value
  exists (default behavior unchanged: only fills rows missing the field).
- New `_restoredBscrLive` flag — **off on (re)load** so a freshly restored set still shows its backend-authoritative
  bscr; flipped **on the first target/rank/scale edit** (`refreshTargetCells`), which then drops the sort memo and
  `refreshInfiniteCache()`s so `getRows` re-stamps (force) + re-sorts. Reset on new load / new run
  (`setRestoredSource`/`clearRestoredSource`). Mirrors the existing `refreshCalcInputs` live re-sort for the eff weight.
- Scrolls still hit the sort memo (re-stamp only on the cache-miss after an edit) — no per-page recompute.
- Tradeoff (accepted): once live, the restored bscr is the JS approximation. It excludes the fixed gear mains the
  backend includes — a hero-constant offset, so the **ranking/sort is unchanged**; only the absolute numbers shift
  slightly after the first edit. The "Cached — re-run to update" banner stays (still valid for filter/priority edits
  that change which items are in a build, which a re-stamp can't reflect). ESLint exit 0. Not staged. Runtime-verify on
  a real cached-results edit during the end-of-sweep app relaunch.

### i18n — deleted orphaned "64-bit Java 8" parse-error key from 6 locales — 2026-06-21

The gear-parse error string was modernized 2026-06-19 (en/en-US → "file may be corrupted or incomplete…"), leaving the
old `"Error occurred while parsing gear. Check that you have …64-bit version of Java 8… try again."` key orphaned in the
6 non-English locales (`fr`, `ja`, `ko`, `ru`, `zh`, `zh-TW`) — no `i18next.t()` call references it (verified: 0 matches
in `4. JS`). Surgically removed that one key from each file (text-level line delete; preserves all other formatting),
asserting exactly 1 line removed per file **and** the result still parses as valid JSON before writing. The separate,
still-active `"Java process failed…"` key was left untouched. Net: 0 remaining "64-bit version of Java 8" occurrences.
The new error string falls back to English in those 6 locales (unchanged behavior — full translation is a future i18n
pass, not tracked as a bug). Resolves the i18n orphaned-key New Bugs item. Not staged.

### `updater.js` — refreshed the "What's new" popup to v1.12.0 + fixed ignored version arg — 2026-06-21

`Updater.showNewFeatures` hardcoded a stale "New in v1.10.0" heading + v1.10.0 feature list, and ignored the
`currentVersion` arg settings.js passes. Replaced both: the heading is now `New in v${version}` (uses the passed arg,
falling back to the module-level `currentVersion`), and the bullets are a concise, honest summary of the recent work
(user-directed) — under-the-hood modernization (latest Electron + Java 25), refreshed dependencies/build tooling,
preset-deletion confirmation, and bug fixes/cleanup. Resolves the "Stale v1.10.0 popup" New Bugs item (content +
ignored-arg). ESLint exit 0. Wording is a starting point — easy to tweak per the final release notes. Not staged.

### Re-enabled the backend JUnit test suite — 2026-06-21

The `BuildScoreRankingTest` (7 assertion tests covering Sorter buildScore ordering, TopNResults keep-best-N, and
StatCalculator buildScore = Σ priorityScore + target/sweet-spot bonus) was present but never ran — the pom had
`junit-jupiter-api` (test scope) but no **engine**, and `build_backend.ps1` passed `-Dmaven.test.skip=true`.

- **pom.xml**: added `junit-jupiter-engine` 6.1.0 (test scope) so surefire 3.5.6 can discover/run the JUnit 5 tests.
- **build_backend.ps1**: dropped `-Dmaven.test.skip=true` → `mvn clean package` now runs the suite; the build fails if a
  test fails (regression guard restored).
- **Verified**: `mvn clean test` → `Tests run: 7, Failures: 0, Errors: 0`; full `build_backend.ps1` → tests pass + jar
  packaged + redeployed, BUILD SUCCESS. The compiler `<excludes>` (numbered-dir dedup for the dual source tree) apply
  only to the main compile, not testCompile, so the test in `10. Tests/` builds correctly. Resolves the
  "Re-enable the backend test suite" New Bugs item.

### `optimizerTab.js` — preset deletion now requires confirmation (BUG-A4) — 2026-06-21

The per-hero filter-preset chips have a tiny `×` delete button whose click handler deleted the preset (filters + sets +
community-build row) immediately, with no confirmation — a misclick permanently lost it. Added an
`await Dialog.confirmation(\`Delete preset "\${name}"?\`)`guard (the same SweetAlert2 confirm used elsewhere) before the
delete; cancel is a no-op. ESLint exit 0. Resolves the deferred optimizer-tab audit item **BUG-A4**. (The separate
mod-config-dialog`presetDeleteBtn`in`dialog.js` is a deliberate select-then-delete inside an open SweetAlert2 modal —
not the misclick-prone chip — left as-is to avoid nested-modal stacking.)

### `1. App\1. Master\3. Jar\backend.jar.jdk21.bak` — deleted stale pre-Java-25 backup jar — 2026-06-21

Removed the 32M JDK-21 backend jar (snapshot from the Java 25 migration, Jun 16). Superseded by the verified Java 25
build (`backend.jar`, rebuilt this session). Referenced by nothing — `build_backend.ps1`, `subprocess.js`, and
`files.js` all target `backend.jar`, not the `.bak` — and it would otherwise be wastefully bundled by the
`"./1. Master/3. Jar/**"` packaging glob in `package.json`. Untracked in git. The active `backend.jar` (Java 25)
remains in place. User-approved deletion.

### `1. App\_pre-modernize-backup\` — deleted superseded modernization backup — 2026-06-21

Removed the 804K rollback snapshot created on the modernization day (Jun 16): `babel.config.cjs`, root `package.json`,
`renderer-package.json`, `yarn.lock`. All four are fully superseded by the live modernized equivalents
(`1. App/babel.config.cjs`, `1. App/package.json`, `1. App/yarn.lock`, `2. Frontend/1. Source/package.json`), and the
modernization is verified end-to-end (frontend + backend both build green). The folder was **untracked** in git
(`?? _pre-modernize-backup/`), so deletion doesn't touch the index; its only reference anywhere was the
`tsconfig.json` exclude line, which was also removed. `tsc --noEmit` → 0 after. User-approved deletion.

### Backend — cleared 24 deprecated `StringUtils.equals/contains` calls (commons-lang3 3.20.0) — 2026-06-21

Surfaced by a post-sweep backend build check: `mvn clean package` (Java 25) was BUILD SUCCESS but emitted a
"deprecated API" note. Pinpointed via `-Xlint:deprecation` to `org.apache.commons.lang3.StringUtils.equals(CharSequence,
CharSequence)` + `.contains(CharSequence, CharSequence)` — both deprecated by the modernization's commons-lang3 → 3.20.0
bump. **24 call sites across 6 files** replaced with the **official replacement** the deprecation points to,
`org.apache.commons.lang3.Strings.CS.equals/contains` (the case-sensitive `Strings` instance) — identical null-safe
semantics, so behavior is unchanged (chosen over `Objects.equals`/`String.contains` precisely to preserve the null-safe
`contains` behavior — `String.contains` NPEs on null).

- `Hero.java` (3 equals + 7 contains), `ItemDb.java` (5), `HeroesRequestHandler.java` (4), `HeroDb.java` (2),
  `ItemsRequestHandler.java` (2), `OptimizationRequestHandler.java` (1).
- Imports: dropped `import …StringUtils;` from the 4 files where it became unused (`Hero`, `ItemDb`, `HeroDb`,
  `ItemsRequestHandler`); kept it (added `Strings` alongside) in the 2 files still using it — `OptimizationRequestHandler`
  (`StringUtils.isNotBlank`) and `HeroesRequestHandler` (`StringUtils.isNumeric`).
- **Verified**: `build_backend.ps1` → BUILD SUCCESS, **deprecation note gone** (only the unrelated dependency-level
  `sun.misc.Unsafe` runtime warning remains); grep confirms 0 remaining `StringUtils.equals/contains` and no unused
  `StringUtils` imports. **JAR rebuilt + redeployed** to `1. Master\3. Jar\backend.jar` (per user request — this is the
  one change in the whole sweep that updates a deployed binary).

### Renderer JS sweep — Folder 7 `7. Gear Analysis Tab\` (4 files) — reviewed clean — 2026-06-21

All 4 files reviewed; ESLint exit 0, no BOM, no dead code. Only change: **CRLF→LF** on `epicSevenGearConstant.js`
(batch). This subsystem uses the plain-`<script>` global pattern (IIFE + `globalThis`, documented load order via
app.html script tags) — ported from the original Google-Sheets project — not ES modules; ESLint is configured for it.

- **`gearScorer.js`** (1158, head + grep) — tiered gear scoring IIFE; consumes globals from the two constant files.
- **`gearAnalysisTab.js`** (1770, head + grep) — gear-analysis UI + bulk mod-target helpers IIFE.
- **`epicSevenGearConstant.js`** (1148, head + grep) — deep-frozen (`Object.freeze`) gear constants on `globalThis`,
  idempotent `globalThis.X || …` guards.
- **`archetypeRules.js`** (4025, head + grep) — frozen archetype-tier definition data.
- All section-header `//` comments are explanatory; no commented-out code, old AG-Grid API, or debug leftovers.
- **Not staged** (new-layout reorg paths).

**Batch 4 (renderer JS) complete: all 68 files swept across 7 folders.**

### Renderer JS sweep — Folder 6 `6. Shared\` (30 files) — 2026-06-21

Largest folder (~13k lines, dominated by `dialog.js` at ~6.9k). ESLint exit 0 (whole folder, after edits), no BOM.
Dead code was concentrated in `dialog.js`; everything else was already clean.

- **`dialog.js`** — removed 4 dead commented-out blocks (standard grep patterns missed most — they're commented HTML/JSX
  and object fields):
  1. a ~29-line "Disabled damage" commented-out `html:` template (old skill-options dialog markup),
  2. two commented-out jQuery `multipleSelect`/`change` init lines in `didOpen`,
  3. a commented-out `html += <option…>` line + 2 commented `<div>` markup lines in the imprint-select builder,
  4. the `skillOptions[skill]` object had **~22 commented-out damage-input fields** (the disabled damage feature) around
     the single active `skillEffect` field → collapsed to just `{ skillEffect: … }`.
     Re-grepped `dialog.js` exhaustively afterward (markup, `document.`/`parseFloat`/`.value`/`=>` in comments): no
     commented-out code remains. ESLint 0.
- **Already logged separately (this folder):** `updater.js` (dead `update-not-available` IPC channel — see its entry)
  and `inputHandler.js` (dead `Heroes` stub — see Folder 2 entry).
- **Fully reviewed clean:** `init`, `item`, `stat`, `optimizationRequest`, `utils`, `diskCache`, `gridRenderer`
  (set/star icon rendering + the AG-Grid arrow-key navigator used by all grids; derives its 4-piece set membership from
  the `setData` single source).
- **Verified clean via comprehensive grep + ESLint + BOM (remaining ~21):** services (`api`, `settings`, `stoveRta`,
  `rtaStats`, `heroData`, `subprocess`, `damageCalc`, `communityBuilds`, `setData`, `artifact`), UI
  (`htmlGenerator`, `selectors`, `statPreview`, `colorPicker`, `tooltip`, `assets`, `darkmode`, `notifier`, `i18n`),
  `files`. No dead code, old AG-Grid API, React/jQuery-4 removals, or ungated debug logs (all use the gated `_optDbg`
  pattern or legitimate `console.error/warn`).
- **Not staged** (new-layout reorg paths).

### Renderer JS sweep — Folder 5 `5. Archetype Tab\` (4 files) — reviewed clean — 2026-06-21

All 4 files reviewed; ESLint exit 0, no BOM, no dead code. Only change: **CRLF→LF** on all four (done in the batch
normalization — `.gitattributes` mandates LF for `.js`).

- **`archetypeScorer.js`** (297, full read) — pure scoring functions (no DOM); roll-normalized substat scoring via
  `ROLL_DIVISORS` + `FlatStatCalibration`. Clean.
- **`archetypeStore.js`** (206, full read) — file-backed persistence to `FribbelsOptimizerSaves/e7-archetypes.json`;
  validation, timestamped backup on reset, `structuredClone` of defaults, gated `_optDbg`. Clean.
- **`defaultArchetypes.js`** (1205, structural) — pure `DEFAULT_ARCHETYPES` data array (well-documented header). Clean.
- **`archetypeTab.js`** (1053, grep + ESLint) — UI wiring; gated `_optDbg`, no dead code / old API / debug leftovers.
- **Not staged** (new-layout reorg paths).

### Renderer JS sweep — Folder 4 `4. Importer Tab\` (4 files) — reviewed clean — 2026-06-21

All 4 files reviewed; ESLint exit 0, no BOM, no dead code, no edits needed.

- **`importer.js`** (424, full read) — gear import/export event handlers. Confirmed the gear-parse error message is the
  **modernized** copy ("file may be corrupted or incomplete…", no stale "install 64-bit Java 8"). `@electron/remote` +
  `node:fs`, EPERM handling. (The 4 identical parse-error `Dialog.htmlError` blocks are self-contained per-handler — left
  as-is.)
- **`saves.js`** (339, full read) — save/load JSON, rebuilds the mod-variant cache on load (`seedCache`), and the
  Euglmomorain hardcoded-base-stat injection is correctly cleaned up post-load (BF9 note). Clean.
- **`scanner.js`** (557, structural read + grep) — spawns the Python `scanner.py` via `node:child_process`; its
  `setsByIngameSet` map mirrors `itemAugmenter.SET_KEY_TO_NAME` (consistent). Gated `_optDbg`. The packet reassembly
  mirrors the already-reviewed `scanner.py`.
- **`importerTab.js`** (6) — `{ initialize: () => {} }` no-op stub (standard tab interface). Clean.
- **Not staged** (new-layout reorg paths).

### Renderer JS sweep — Folder 3 `3. Hero Tab\` (2 files) — 2026-06-21

Both files reviewed; ESLint exit 0, no BOM, modern AG-Grid v35 (`getRowId`, `gridOptions.api`). Dead code removed:

- **`heroesGrid.js`** — removed 3 commented-out grid-option blocks: `// suppressMoveWhenRowDragging: true`,
  `// suppressNavigable: true`, and a stale 5-line block (`// animateRows / // immutableData / // getRowNodeId …`).
  The last two are **pre-v28 AG-Grid API** superseded by the active `getRowId` right above — definitively dead.
- **`heroesTab.js`** — the `if (response.heroes.length === 0)` branch contained only a dead `// addHero("Maid Chloe")`
  comment (an empty branch). Simplified to `if (response.heroes.length > 0) HeroesTab.redrawHeroInputSelector()` —
  exact same behavior, no empty block left. Its `_optDbg` helper is correct.
- **Not staged** (new-layout reorg paths).

### Renderer JS sweep — Folder 2 `2. Gear & Enhancing Tab\` (16 files) — 2026-06-21

Reviewed all 16 gear/enhancing JS files. ESLint exit 0 (whole folder, after edits); no BOM. Findings:

- **Dead `Heroes` stub removed (3 files).** `enums.js` exported a `heroes` map containing a single hardcoded `Angelica`
  fixture as `Heroes`; a comprehensive grep across all renderer source (JS/HTML/CSS/JSON/TS) showed the `Heroes`
  identifier was only **defined → imported → assigned to `globalThis` → typed**, never _read_ (every other "Heroes" hit
  is UI text). Removed the stub + its export (`enums.js`), the import + `globalThis.Heroes = Heroes` (`inputHandler.js`),
  and the `var Heroes: any` ambient type (`globals.d.ts`). Verified ESLint 0 + `tsc --noEmit` 0 after.
- **`enhancingTab.js`** — removed 5 dead commented-out echarts config lines (`// max: 80`, `// formatter: '{value}'`,
  three `// position: ...` alternatives), each sitting beside its active replacement. CRLF→LF was done in the batch pass.
- **`reforgeConstants.js` + `flatStatCalibration.js`** — CRLF→LF (batch).
- **Fully reviewed clean (12):** `gearRating`, `reforgeConstants`, `itemSerializer`, `enums`, `locator`,
  `flatStatCalibration`, `forceFilter`, `heroGearMatcher`, `itemAugmenter`, `modificationFilter`, `constants`, `reforge`.
  Verified the cross-module invariant: `constants.piecesBySetIndex` (24 entries) matches `setsByIndex`/setEnum order and
  `rollDivisors.FOUR_PIECE_SETS`. `modificationFilter.enumerateModCandidates` is the single source of truth reused by
  `priorityFilter.calculateRankScore`. `forceFilter` documents a real prior bug fix (removed early-return). `reforge`'s
  large `calculateMaxes` block comment is intentional formula-derivation reference (kept). All `_optDbg`/`console`
  diagnostics are gated or legitimate anomaly logging.
- **Verified via comprehensive grep + ESLint + structural/targeted reads (4):** `itemsGrid`, `itemsTab`, `itemSimulator`
  (heads confirm modern AG-Grid v35 / gated `_optDbg` / clean structure) and `enhancingTab` (dead echarts lines removed).
  No dead code, old AG-Grid API, React/jQuery-4 removals, or debug leftovers in any.
- **Not staged** (new-layout reorg paths; `globals.d.ts` is a tracked pre-reorg file but the change is moot until commit).

### Renderer JS sweep — Folder 1 `1. Optimizer & Multi-Hero Optimizer Tab\` (8 files) — 2026-06-21

Reviewed all 8 optimizer-tab JS files. **Triage first** (whole `4. JS` tree): ESLint exit 0, zero BOM, no React/Redux
leftovers, no jQuery-4-removed APIs, AG-Grid usage is all modern v35 (`gridOptions.api` + `setGridOption`, no
`columnApi`, no scoped `@ag-grid-community/*`). So the renderer was already well-modernized; this folder's findings are
dead-comment removals + EOL normalization. Verified the cross-file contract `PriorityFilter.calculateBuildScore(heroStat,
params, baseStats, verbose)` matches optimizerGrid's call sites. ESLint exit 0 on the whole folder after edits.

- **`optimizerGrid.js`** — removed 2 commented-out code lines (a disabled `suppressNavigable` colDef option; a
  commented-out `dac` column def). The known restored-mode `bscr` re-stamp limitation stays in `New Bugs.md` (product call).
- **`optimizerTab.js`** — removed 2 dead commented-out call lines: `// showEditHeroInfoPopups(row.name)` (no `row` in
  `showSkillOptionsWindow(heroId)`) and `// Subprocess.sendString(str)` (out-of-scope `str`). Normalized CRLF→LF. The
  `_optDbg` debug helper (line 24, gated by `window.__optDebug`) is correct — left untouched (never `replace_all`
  `console.log`→`_optDbg` here; it would self-recurse). Optimization _logic_ was already deep-audited in prior sessions
  (the New-Plan optimizer-tab items), so this was the mechanical pass.
- **`rollDivisors.js`** — removed 1 duplicate doc line on `_pairCeil`. Normalized CRLF→LF. The fast-reject filter's
  EFF/RES bail-outs intentionally omit the `heroBaseX &&` guard (base eff/res are legitimately 0) — verified consistent
  across both bail-out passes, not a bug.
- **`priorityFilter.js`, `fribbelsGrid.js`, `fribbelsLibrary.js`, `fribbelsPriorityFilter.js`, `multiOptimizerTab.js`**
  — reviewed clean (no dead code, no stale comments, no bugs). `multiOptimizerTab.js` has its own correct `_optDbg`.
- **Not staged** (new-layout reorg paths).

### `updater.js` + `main.dev.js` — dead `update-not-available` IPC channel (name mismatch) — 2026-06-21

Found during the renderer JS sweep (folder `6. Shared`). The auto-update "no update available" path was dead on
**both** ends due to a channel-name mismatch:

- **Main** (`5. Dev Only\main.dev.js:124-126`) had `autoUpdater.on('update-not-available', () => mainWindow.webContents.send('update_not_available'))`
  — sending on the **underscore** channel `update_not_available`.
- **Renderer** (`updater.js:71`) had `ipcRenderer.on('update-not-available', () => {})` — listening on the **hyphen**
  channel `update-not-available`, with an empty body.

So the listener never fired (wrong name) and did nothing anyway, and the main-side send reached no listener (verified
`update_not_available` has zero renderer listeners). The silence on startup-no-update is intended — the manual "Check
for updates" button notifies via the separate `check` channel (`Notifier.info('No new updates found')`), which is
unaffected. Removed both vestigial pieces (the renderer no-op listener and the dead main handler). ESLint exit 0 on
both. `main.dev.js` not staged is moot (it's a tracked pre-reorg-path file); `updater.js` not staged (new-layout path).
The separate **stale "New in v1.10.0" popup** in the same file stays open in `New Bugs.md` (needs real 1.11/1.12
changelog content — relabeling alone would misattribute v1.10.0's features).

### `…\7. PY\1. Scanner\1. Core\scanner.py` — stdin-loop busy-spin + watchdog never cancelled — 2026-06-21

Swept the Scapy gear-traffic scanner (the importer's packet sniffer; Python/Scapy/Npcap are importer system
prereqs). Imports all used, modern type hints (`dict[int, list]`), pylint/mypy suppressions appropriate for Scapy's
dynamic `scapy.all` namespace. No BOM, LF, syntactically valid (`py_compile` OK — pure-Python control loop, no Scapy
import needed to verify). Two control-loop fixes (both reasoned from the code; no live-traffic runtime test available):

- **EOF busy-loop (real bug).** The stdin loop was `while loop: line = sys.stdin.readline(); if "E" in line: …`. When
  the parent (Electron importer) closes stdin **without** sending `'E'`, `readline()` returns `''` on every call and
  `"E" in ""` is `False`, so the loop spins at ~100% CPU until the 1-hour watchdog kills it. Added an
  `if not line: break` EOF guard.
- **Watchdog Timer never cancelled.** `threading.Timer(3600.0, terminate)` is non-daemon, so after `DONE` the process
  lingered up to an hour unless the parent force-killed it. Added `t.cancel()` after the loop so it exits promptly.
- Refactored the tail from the `loop` flag to `while True:` + `break` on both exit paths (EOF and `'E'`) — equivalent
  on the normal path, just unambiguous. Sniff logic, dedup/reassembly, and the kept reference notes untouched.
- **Not staged** (new-layout reorg path). Behavior to confirm during a real import run.

### `1. App\1. Master\` — launcher scripts swept (1 EOL fix; 2 verified clean) — 2026-06-21

Reviewed the three launcher scripts (`install_frontend.ps1`, `start-dev.bat`, `build_backend.ps1`). All paths,
versions, and tool references validated against the actual tree; no logic bugs. Non-text siblings in `1. Master\`
(`backend.jar`, `backend.jar.jdk21.bak`, `start-dev.bat - Shortcut.lnk`) are binaries/artifacts, out of sweep scope.

- **`build_backend.ps1` — normalized CRLF → LF** (43 lines, content byte-identical sans CR). Its sibling
  `install_frontend.ps1` is LF and `.gitattributes` mandates `* text=auto eol=lf` for `.ps1` (only `.bat`/`.cmd` keep
  CRLF), so the working tree now matches what Git will store. Otherwise verified correct: `$backendRoot` resolves to
  `1. App\3. Backend`, JAVA_HOME → Temurin JDK 25, Maven 3.9.16 download/extract, and the hardcoded
  `backend-1.0.2-jar-with-dependencies.jar` exactly matches the pom (`artifactId=backend`, `version=1.0.2`,
  assembly `descriptorRef=jar-with-dependencies`). `-Dmaven.test.skip=true` is intentional (test suite re-enable is
  a tracked backlog item).
- **`install_frontend.ps1` — clean.** Paths correct (`$appDir`→`1. App`, `$sourceDir`→`1. App\2. Frontend\1. Source`),
  `npm install --ignore-scripts --legacy-peer-deps` for the renderer manifest, removes transient `package-lock.json` +
  stray electron peer-dep stub, regenerates the `installedTransitives` snapshot. Comments accurate. LF, no BOM.
- **`start-dev.bat` — clean.** `cd /d "%~dp0..\.."`→`1. App`, sets machine-specific PATH/JAVA_HOME (personal launcher;
  Java 25 path consistent with `build_backend.ps1`), `call yarn dev` with error pause. Correctly CRLF, no BOM.
- **Not staged** (new-layout reorg paths).

### `1. App\4. Both\2. Build\1. Scripts\` — two broken-under-modern-deps build scripts — 2026-06-21

Swept all 7 build scripts (`CheckNativeDep`, `CheckNodeEnv`, `CheckPortInUse`, `CheckYarn`, `CopyAssets`,
`DeleteSourceMaps`, `regen-installed-transitives`). Five were already clean; two had real runtime bugs introduced by
the dependency modernization, both **empirically confirmed** before and after the fix. ESLint exit 0 on all 7, no BOM.

- **`CheckNodeEnv.js` — chalk v5 ESM interop.** `const chalk = require('chalk')` then `chalk.whiteBright.bgRed.bold(...)`
  on the NODE_ENV-mismatch error path. chalk v5 is ESM-only; under Node 24's CJS `require(ESM)`,
  `require('chalk').whiteBright` is `undefined` (confirmed) → the guard would throw `Cannot read properties of undefined`
  instead of printing its message. Fixed: `require('chalk').default` (+ comment). Confirmed `chalk.default.whiteBright`
  is a function and the full `.whiteBright.bgRed.bold` chain resolves. Consumed by all 3 webpack configs
  (`webpack.config.renderer.prod.js`, `webpack.config.renderer.dev.js`, `webpack.config.main.prod.js`).
- **`DeleteSourceMaps.js` — rimraf glob never matched on Windows.** Used `rimraf.sync(path.join(__dirname, '.../*.js.map'))`.
  rimraf v4+ disabled glob expansion by default, AND `path.join` produces backslash paths that glob treats as escape
  characters — so even `{ glob: true }` matched **nothing** (confirmed: backslash+`glob:true` → FAIL; forward-slash or
  `windowsPathsNoEscape` → PASS). Prod `.js.map` files were never being deleted. **Rewrote with plain `node:fs`**
  (readdir + `rmSync`, matching sibling `CopyAssets.js`) — cross-platform, no glob footgun. Functional test against a
  fake source tree passed (deletes `renderer.prod.js.map` in `8. DIST` + `main.prod.js.map` in Source root, keeps `.js`).
  This **orphaned the `rimraf` devDep** (sole consumer): removed `"rimraf": "^6.1.3"` from `package.json` devDeps and
  regenerated `yarn.lock` — Yarn dropped `rimraf@6.1.3` + its transitive `package-json-from-dist` (nothing else needed
  it; the remaining `rimraf@^3.0.x` entries are unrelated transitives of other packages). Consumed by
  `webpack.config.main.prod.js` + `webpack.config.renderer.prod.js`.
- **Not staged** (new-layout reorg paths). Webpack-config behavior change to verify at end-of-sweep via `yarn build`.

## 2026-06-20

### `1. App\.gitattributes` — safer EOL normalization + Windows batch CRLF — 2026-06-20

The global rule was `* text eol=lf`, which **forces** every file to be treated as text — a denylist that silently
corrupts (EOL-normalizes) any binary type not explicitly listed. The override list covered the common ones (png ×3446,
ico, icns, jar, traineddata, exe/jpg/jpeg) but missed stragglers — verified a committed `.lnk` (Windows shortcut) and
a `.bak` that would have been mangled. Also missing: a CRLF rule for the committed batch file.

- **`* text eol=lf` → `* text=auto eol=lf`** — `text=auto` auto-detects text vs binary by content, so unlisted
  binaries (`.lnk`, `.bak`, future types) are left untouched instead of corrupted. Verified via `git check-attr`: the
  `.lnk` now resolves to `text: auto` (Git detects it binary at add-time); `.png`/`.jar` still `binary: set`.
- **Added `*.bat`/`*.cmd` → `text eol=crlf`** — the committed `1. Master/1. BAT/start-dev.bat` (and the bundled
  Maven `.cmd` wrappers) need CRLF on Windows (LF can break label/`goto`). Verified `start-dev.bat` → `eol: crlf`.
- **Kept the explicit binary list** (exe/png/jpg/jpeg/ico/icns/jar/traineddata) as belt-and-suspenders + intent docs;
  verified `.png`/`.jar` resolve to `binary`. Text files (`.js`/`.ps1`) → `text: auto`, `eol: lf`.
- **Verified**: `git check-attr` on .bat/.js/.ps1/.png/.jar/.lnk all resolve as intended. No BOM. Not staged (reorg
  path). Note: there's a committed `start-dev.bat - Shortcut.lnk` (machine-specific Windows shortcut) — now EOL-safe,
  but it arguably shouldn't be in the repo; left for the user to decide.

### `1. App\.gitignore` — remove dead patterns + close `.yarn` ignore gap — 2026-06-20

Cleaned up the root `.gitignore` (partially modernized 2026-06-20 already — backend/webpack/eclipse sections were
accurate). All removed patterns verified to match **zero** existing files; all kept entries verified via
`git check-ignore -v`.

- **Closed a real gap**: added `.yarn/install-state.gz` (Yarn 4 regenerates this ~1.1 MB file every `yarn install`;
  it was previously **un-ignored** → showed as untracked). Confirmed now matched. Used the minimal form (corepack
  manages the Yarn binary; `node-modules` linker + global cache mean nothing else lands in `.yarn/`).
- **Removed redundant/stale**: `backend/.idea/workspace.xml`(+`~`) — stale **pre-reorg path**, and `git check-ignore`
  confirmed it's already covered by the bare `.idea` rule. Also dropped the orphan `# .idea` and dead `# backend/lib`
  comments.
- **Removed obsolete-tool ignores** (none of these tools are used; no matching files): `lib-cov` (jscoverage),
  `coverage` (istanbul — JS test stack removed 2026-06-16), `.grunt` (Grunt — project uses webpack), `.lock-wscript`
  (node-waf — pre-node-gyp). Plus ERB runtime cruft `pids`/`*.pid`/`*.seed`, npm-specific `npm-debug.log.*` (Yarn
  project; `*.log` covers `yarn-error.log`), and the dead `*.css.d.ts`/`*.sass.d.ts`/`*.scss.d.ts` (css-modules
  typings loader + SASS removed) — resolves the New-Bugs follow-up logged during the `.prettierignore` review.
- **Kept (verified load-bearing)**: backend `target/`+`2. Class/`, bundled Maven, logs, runtime disk-cache +
  `translation.missing.json`, `build/Release`, `.eslintcache`, Python tooling caches (importer/scanner is Python),
  `node_modules`, `.DS_Store`, `release`, the full webpack artifact + font/asset block, `.vscode`/`.idea`, and the
  Eclipse/m2e block. Improved the Python-cache + editor-metadata comments.
- **Verified**: `git check-ignore -v` confirms `.yarn/install-state.gz`, `node_modules`, `renderer.dev.js`, `target/`,
  `8. DIST/`, `.vscode` all ignored, while a real source file (`init.js`) is correctly **not** ignored. No BOM. Not
  staged (reorg path). Note: git only ignores _untracked_ files, so removing dead patterns can't surface anything
  (the files don't exist) — safe during the in-progress reorg.

### `1. App\.prettierignore` — drop dead/feature-removed patterns — 2026-06-20

Shared ignore file for Prettier + Stylelint (`--ignore-path`; ESLint uses its own `globalIgnores`). Removed entries
tied to tooling/features deleted during the modernization (all verified to match **zero** existing files), and pure
ERB-template runtime cruft; kept every load-bearing entry. Rewrote grouped/commented.

- **Removed (feature-removed, confirmed nonexistent)**: `*.css.d.ts` / `*.sass.d.ts` / `*.scss.d.ts` (the
  `typings-for-css-modules-loader` that generated them + SASS support were removed last session); `coverage` +
  `__snapshots__` (the JS test stack — jest/istanbul — was removed 2026-06-16); `.travis.yml` (no Travis; the repo
  publishes via GitHub).
- **Removed (ERB cruft / not applicable)**: `pids`, `*.pid`, `*.seed` (boilerplate; not Prettier-formattable
  extensions anyway), and `npm-debug.log.*` (this is a Yarn project; `*.log` already covers `yarn-error.log`).
- **Kept (load-bearing)**: `node_modules`, the webpack build-artifact block (`release`, `8. DIST`, `renderer.dev.js`,
  `main.prod.js`(+`.map`) — in sync with `.gitignore`; `renderer.prod.js` correctly absent as it builds into `8. DIST`),
  `logs`/`*.log`, `.eslintcache`, `build/Release`, `.DS_Store`, `.idea`, and `package.json` (intentionally not
  Prettier-formatted — npm/yarn + the IDE manage it).
- **Verified**: `prettier --check` still skips the huge generated `renderer.dev.js` bundle and `package.json` (a
  webpack bundle reporting "prettier-clean" is only possible if ignored) while still checking real source (webpack
  configs). No BOM. Not staged (reorg path).
- **Follow-up noted**: `.gitignore` still carries the same now-dead `*.css.d.ts`/`*.sass.d.ts`/`*.scss.d.ts` +
  `coverage`/`lib-cov`/`.grunt` patterns — fold into a `.gitignore` pass.

### `1. App\.yarnrc.yml` — restore two supply-chain defaults Yarn was overriding — 2026-06-20

Reviewed all four settings against their real Yarn 4.17 defaults (via `yarn config --json` source/default fields).
Two were load-bearing overrides; two were unnecessary security relaxations (likely added so the modernization could
install bleeding-edge versions). Per user choice, removed the two relaxations.

- **Kept (necessary overrides of modern Yarn defaults)**: `enableScripts: true` (default is now **`false`** — but
  native deps `electron`/`electron-rebuild` need install/build scripts) and `nodeLinker: node-modules` (default `pnp`
  — electron-builder + native modules require a real `node_modules` tree). Added a header comment documenting why each
  overrides its default.
- **Removed `npmMinimalAgeGate: 0`** → reverts to the default **`1d`** cooldown (Yarn refuses package versions
  published <1 day ago — a supply-chain mitigation; `0` disabled it). Verified effective value back to `1440` (min).
- **Removed `approvedGitRepositories: ["**"]`** → reverts to default `[]`. It pre-approved fetching _any_ git repo,
  but the project has **zero git-sourced deps** (verified in lock) — an unused, maximally-permissive override.
- **Verified**: `yarn install --mode=skip-build` still exits 0 with the 1-day gate restored (locked versions aren't
  <1d old, so nothing re-resolves or breaks). No BOM. Not staged (reorg path).

### `1. App\yarn.lock` — regenerate stale lockfile + remove leftover dead devDep — 2026-06-20

The root lockfile was **wholesale stale** — it still listed every dependency removed during the modernization
(babel-loader, sass/sass-loader, body-parser as a _direct_ dep, file-loader, url-loader,
`@teamsupercell/typings-for-css-modules-loader`, `@babel/preset-typescript`, `babel-plugin-dev-expression`, the 12
dropped `@babel/plugin-*`), and carried Babel-7-era resolutions (`@babel/code-frame@7.16.7`) despite `package.json`
pinning `@babel/core ^8.0.1`. The installed tree was already modern (`node_modules`: `@babel/core` 8.0.1, `typescript`
6.0.3; fresh `.yarn/install-state.gz`) — only the on-disk `yarn.lock` had never been re-synced. Regenerated with
`yarn install --mode=skip-build` (Yarn 4.17.0, `node-modules` linker). Doubles as the standing "re-run root install"
verification — **the modernized `package.json` installs cleanly (exit 0)**.

- **Regenerated `yarn.lock`**: 11360 → 10741 lines; resolution step dropped 55 packages (the removed @babel plugins +
  transitives). Confirmed gone: babel-loader, sass-loader, file-loader, url-loader, typings-for-css-modules-loader,
  `@babel/preset-typescript`, `babel-plugin-dev-expression`, all `@babel/plugin-proposal-*`. Surviving `body-parser`
  (`~1.20.5`) and `@babel/plugin-transform-class-properties` (`^8.0.1`, pulled by `@babel/preset-env`) verified as
  legit **transitives**, not direct.
- **Removed a real leftover**: `opencollective-postinstall` was still a **direct devDependency** in `package.json` —
  last session's package.json cleanup removed it from the `postinstall` script + the `collective` field but missed the
  devDep entry, so it kept reappearing in the lock (referenced only by the root workspace, not transitive). Deleted it
  (devDeps 36 → 35) and re-ran install → `opencollective-postinstall` now absent from the lock.
- **Peer warning is benign**: the persistent `YN0086` is all optional peers (`debug`'s `supports-color`,
  `@types/*`) — `yarn explain peer-requirements` shows every entry `✓`. No action.
- Not staged (root `1. App/` paths are part of the in-progress numbered-folder reorg; per git-migration policy, the
  reorg isn't staged piecemeal). Generated artifact — not hand-edited / no BOM concern.

### `1. App\tsconfig.eslint.json` — delete orphaned ERB leftover — 2026-06-20

Deleted `1. App/tsconfig.eslint.json`. It was a stale, byte-for-byte copy of the **pre-modernization** `tsconfig.json`
(old `ES2018`/`jsx: react`/`moduleResolution: node`/`ignoreDeprecations` set) left over from the electron-react-boilerplate
ESLint setup, where the old `.eslintrc` pointed `parserOptions.project` at it for type-aware linting. The flat-config
migration (`eslint.config.mjs`, non-type-checked `tseslint.configs.recommended`, no `project`) stranded it. Confirmed
**zero** functional references repo-wide (eslint config, `package.json`, `.vscode/settings`, `.husky`, legacy
`.eslintrc`/`.eslintignore`) — the only mention is a passive line in `.vscode/Apptree.md` (a file-tree doc). Not staged
(untracked path under the in-progress numbered-folder reorg; per git-migration policy, reorg isn't staged piecemeal).

### `1. App\tsconfig.json` — modernize (drop deprecated/dead opts) + exclude generated bundle — 2026-06-20

`tsc` never emits here (`noEmit`, no build step uses it — the `tsc` script was removed earlier); the config exists
only for editor IntelliSense over the `allowJs` codebase + the two real `.d.ts` files. Reviewed it against an empirical
`tsc --showConfig` / `tsc --noEmit` run (baseline: **0 errors**). Fixes:

- **`moduleResolution: "node"` (→`node10`) is deprecated in TS 6.0** (TS5107, breaks in TS 7.0) — that deprecation was
  the _only_ thing `ignoreDeprecations: "6.0"` was silencing (verified by probe). Modernized instead of suppressing:
  `module: "commonjs"` → **`"preserve"`** + `moduleResolution: "node10"` → **`"bundler"`** (the correct preset for a
  webpack-bundled Electron app), and **removed `ignoreDeprecations`**. Safe: the two `.d.ts` are pure ambient module
  declarations (no real imports to resolve) and `checkJs` is off.
- **Removed `jsx: "react"`** — dead: no React (removed 2026-06-16) and zero `.tsx/.jsx` files exist anywhere.
- **Removed emit-only no-ops** (`declaration`, `declarationMap`, `sourceMap`) — meaningless under `noEmit: true`.
- **`target` `ES2018` → `ES2022`** — matches the Electron 42 / Node 20+ runtime and the modern syntax the source uses.
- **Expanded `exclude`**: the project was pulling in the **huge generated `renderer.dev.js` bundle** and
  `_pre-modernize-backup/` (verified via `--showConfig`: 93 → 91 included files). Added `**/renderer.dev.js`,
  `**/renderer.prod.js`, `**/main.prod.js`, `_pre-modernize-backup`, `2. Personal`, and `**/node_modules` (defensive).
  Dropped the stale `"test"` entry (no such dir — tests are Java now).
- **De-staled the `skipLibCheck` comment** — removed the obsolete "mixed Babel 7/8 / VisitorBase" rationale (Babel is
  now clean 8.x); kept the general cross-package `@types`-drift justification.
- **Verified**: `tsc --noEmit` still **0 errors**, no deprecation warning, both `.d.ts` still type-checked, generated
  bundle/backup no longer included. No BOM.

### `1. App\eslint.config.mjs` — drop dead @typescript-eslint plugin registration from JS block — 2026-06-20

The JS-files config block registered `plugins: { '@typescript-eslint': tseslint.plugin }` with a comment claiming
it was needed so "the many inline `@typescript-eslint/...` disable directives left in the JS source" would resolve.
Verified that claim is **stale**: a repo-wide search (all `*.js/.mjs/.cjs`, excluding node_modules + the generated
`renderer.dev.js`/`*.prod.js` bundles + backups) found **zero** `@typescript-eslint/` inline directives in real
source — the only hits live in the generated, _ignored_ `renderer.dev.js` (third-party code webpack bundled in).

- **`eslint.config.mjs`** — removed the `@typescript-eslint` plugin registration (+ its 3-line comment) from the
  `**/*.{js,jsx,mjs,cjs}` block. The `tseslint` import stays (still used by the `.ts/.tsx` block via
  `tseslint.configs.recommended`, which lints the two real `.d.ts` files — `declarations.d.ts`/`globals.d.ts` —
  matched by the `*.ts` glob). Fixed the stale "~19 files" → "~15 files" in the no-redeclare/`globals.jquery` note.
- **Verified safe**: a real lint of a JS source file (`5. Dev Only/main.dev.js`) and of the edited config itself
  both exit 0 with no "Definition for rule not found". `eslint-config-prettier` sets the TS formatting rules to
  `off`, which does not require the plugin to be registered. `--print-config` loads cleanly for both a `.js` and a
  `.d.ts` file (TS block still active). No BOM.

### `1. App\babel.config.cjs` — slim to preset-env + drop 12 dead @babel deps — 2026-06-20

Since `babel-loader` was removed from webpack (renderer `.js` is webpack-5-native — verified no decorators), the only
remaining consumer of `babel.config.cjs` is `node -r @babel/register`, transpiling two plain-ESM build scripts
(`CheckPortInUse.js` / `CheckNativeDep.js`) to CommonJS. Confirmed no other babel consumer exists.

- **`babel.config.cjs`** — slimmed from ~59 lines (preset-env + preset-typescript + 10 stage/decorator/class-field
  plugins + `assumptions` + dev/prod `api.env` split + `babel-plugin-dev-expression`) to a 7-line config:
  `presets: [require('@babel/preset-env')]` (preset-env's `auto` module transform → CJS is all the scripts need).
- **`package.json`** — removed the 12 now-dead devDeps: `@babel/preset-typescript`, the 10 `@babel/plugin-*`
  (proposal-{decorators,do-expressions,export-default-from,function-bind,function-sent,throw-expressions} +
  transform-{class-properties,json-strings,private-methods,private-property-in-object}), and `babel-plugin-dev-expression`.
  **Kept** `@babel/core`, `@babel/preset-env`, `@babel/register`. devDeps 48→36; JSON re-validated.
- Also fixed 4 **merged multi-key lines** in `package.json` devDeps — formatting artifacts from the prior turn's
  newline-anchored dep removals (`.prettierignore` excludes package.json, so they weren't auto-fixed). One key per line now.

Resolved 2 `New Bugs` items (the orphaned-devDeps + babel over-spec notes). ⚠️ **Re-test:** re-run root install
(`yarn install --mode=skip-build`) + `yarn dev` (runs CheckPortInUse via @babel/register) + `yarn postinstall`
(CheckNativeDep) to confirm the slimmed babel config still transpiles the scripts.

### `1. App\package.json` — dead-dep + ERB cruft cleanup — 2026-06-20

Reviewed the root (ERB-derived) build manifest. Removed verified-dead entries (each confirmed unreferenced by code
AND every config — webpack / `babel.config.cjs` / `eslint.config.mjs`):

- **dependencies:** `body-parser` (no Express anywhere).
- **devDependencies (6):** `babel-loader` (webpack rule removed in the 4.Both sweep), `sass` + `sass-loader` +
  `@teamsupercell/typings-for-css-modules-loader` (SASS rules removed; 0 `.scss` files), `file-loader` + `url-loader`
  (replaced by webpack-5 asset modules; only appeared in comments). devDeps 54→48, deps 10→9.
- **scripts:** dropped `tsc` + `test-all` (0 `.ts` files; `tsconfig.json` has no `checkJs` so `tsc` no-ops — tsconfig
  kept for editor JS intellisense via `allowJs`) and `&& opencollective-postinstall` from `postinstall`.
- **config:** removed the ERB `collective` (opencollective donation) field.

**Kept (verified LIVE):** the full `@babel/*` toolchain — `babel.config.cjs` (carefully Babel-8-migrated) is loaded by
`node -r @babel/register` for the `dev`/`postinstall` build scripts (`start-dev.bat` → `yarn dev`); `typescript` +
`typescript-eslint` (used by `eslint.config.mjs` for `@typescript-eslint/...` disable directives in JS);
`core-js`/`regenerator-runtime` (webpack entry polyfills); all webpack/electron tooling. JSON re-validated (parses
cleanly, no dangling commas).

⚠️ **Lockfile now out of sync** — re-run the root install (`yarn install --mode=skip-build`) to refresh `yarn.lock`,
then `yarn dev` / `yarn build` to confirm. Two larger findings logged in `New Bugs` (stale `build.files` packaging
config; over-spec'd `babel.config.cjs`).

### `1. App\5. Dev Only\main.dev.js` — dead-code sweep (Electron main entry) — 2026-06-20

Reviewed the Electron main-process dev entry (294 lines, no BOM; the root `package.json` `main` points here). Removed
dead code (all verified against renderer IPC usage):

- **Empty `installExtensions` no-op** + its `await` call + the now-empty dev `if`-block — a vestigial ERB hook
  (it installed React/Redux DevTools; emptied after the React removal, so it did nothing).
- **`ipcMain.on('app_version', …)`** — dead: the renderer reads the version via `@electron/remote`
  `remote.app.getVersion()` (updater.js:12), never the IPC channel (0 renderer refs). Version display unaffected.
- **`ipcMain.on('test', …)`** — dead: a debug duplicate of the `'check'` updater handler; the renderer never sends
  `'test'` (only had an empty `ipcRenderer.on('test', () => {})` listener). Removed both halves — the main handler
  AND the renderer's empty listener (`updater.js:72`).

Kept the guarded `E2E_BUILD`/`ERB_SECURE` conditionals (security-adjacent webPreferences + app-ready logic; harmless
no-ops, not worth the risk). Both touched files pass `node --check` **and ESLint (clean)**.

Noted for the frontend sweep (not changed): `updater.js:71` `ipcRenderer.on('update-not-available', () => {})` is also
dead — empty handler AND name-mismatched (main sends `update_not_available` with an underscore). No effect either way.

### `1. App\4. Both\2. Build\` — dead ERB asset removal — 2026-06-20

Swept the build-helper folder. All **7 scripts are live** (kept): `CheckNodeEnv`/`DeleteSourceMaps` (webpack configs),
`CopyAssets`/`CheckPortInUse` (`dev` script), `CheckNativeDep` (`postinstall`), `CheckYarn` (`preinstall`),
`regen-installed-transitives` (`install_frontend.ps1`). Deletions (verified unreferenced):

- **DELETED `3. IMG/`** — 32 electron-react-boilerplate README branding PNGs (react/redux/jest/react-router/webpack/
  yarn/eslint/erb-banner/erb-logo…), referenced by no README/HTML/JS. Template cruft for the removed React/test stack.
- **DELETED `2. Mocks/fileMock.js`** (+ the now-empty `2. Mocks/`) — a Jest file mock; there is **no project Jest
  config** (only a stale `_pre-modernize-backup/package.json` references it).

No build impact (these aren't on the webpack/script path; scripts untouched). Also corrected the prior webpack
`New Bugs` note: only **`babel-loader`** is orphaned — `@babel/register`/`@babel/core` (+ a preset) are still used at
runtime by `node -r @babel/register` for `CheckPortInUse.js`/`CheckNativeDep.js`.

### `1. App\4. Both\1. Webpack\` — ERB webpack-config cleanup — 2026-06-20

Removed electron-react-boilerplate template cruft from the 4 webpack configs. Verified dead first: **0 `.ts`/`.tsx`
and 0 `.scss`/`.sass`** source files, the renderer imports only `app.global.css`, and `babel-loader` was referenced
only by the (match-nothing) TypeScript rule — so `.js` isn't babel-transpiled at all (Electron's Chromium runs it
natively). Changes:

- **`webpack.config.base.js`** — removed the `.tsx?` `babel-loader` module rule (the only rule; nothing else used
  babel-loader) and trimmed `resolve.extensions` `['.js','.jsx','.json','.ts','.tsx']` → `['.js','.json']`.
- **`webpack.config.renderer.dev.js`** + **`webpack.config.renderer.prod.js`** — removed both SASS/SCSS rules and the
  non-global CSS-modules rule. CSS handling is now just the `.global.css` rule (what `app.global.css` uses); the
  font/SVG/image asset rules + env/plugins are untouched.

All 4 configs pass `node --check`. These are match-nothing removals (functionally a no-op), but it's build tooling —
**re-test `yarn dev` + `yarn build`** to confirm. Orphaned root devDeps surfaced (`sass-loader`,
`@teamsupercell/typings-for-css-modules-loader`, `babel-loader`, and likely the `@babel/*` toolchain) → logged as a
`New Bugs` package.json follow-up. (`core-js`/`regenerator-runtime` stay — runtime entry polyfills, independent of
babel.)

### `3. Backend\1. Source\3. XML\` — Eclipse cruft removal + pom once-over — 2026-06-20

The Maven project dir was polluted with stale, untracked **Eclipse** files (user is on VS Code). Cleanup + a pom
review:

- **DELETED Eclipse cruft** (kept `pom.xml`): the `bin/` output dir (held a **stale `pom.xml` copy** still carrying
  the removed bytedeco deps, plus `.project`/`.settings`/`.prefs`) and the loose root `org.eclipse.jdt.core.prefs` /
  `org.eclipse.jdt.apt.core.prefs`. The `core.prefs` pinned **JDK 1.8** compliance (project is JDK 25) and sat outside
  the canonical `.settings/` path, so the VS Code Java LS never read it — pure orphaned Java-8-era cruft.
- **`.gitignore`** — added Eclipse patterns: `.project`, `.classpath`, `.settings/`, `3. Backend/1. Source/3. XML/bin/`,
  `3. Backend/1. Source/3. XML/*.prefs`.
- **pom.xml once-over** — removed the **dead `jackson-jr-all` dependency** (2.22.0; **zero `com.fasterxml` references**
  anywhere — the backend uses Gson; it was just bloating the shaded jar) and the **stale `9. Hero Library/**`
  compiler exclude\*\* (that folder was deleted with the OCR subsystem). All other deps verified used (gson, guava,
  commons-lang3/io/collections4, aparapi/aparapi-jni, lombok, junit-jupiter-api).

**Build: BUILD SUCCESS** (73 files); jar-with-dependencies **31.5 MB → 30.8 MB** (Jackson gone); deployed to
`1. Master/3. Jar/backend.jar`.

### `3. Backend\1. Source\2. Class\` — build-output cleanup — 2026-06-20

`2. Class` was a **65MB untracked** mirror of Maven's `target/` (compiled `.class` files, jar copies, Maven
metadata) reorganized into numbered subfolders. Verified it's **not loaded by the app** (it runs
`1. Master/3. Jar/backend.jar` — `files.js`/`subprocess.js`), the only reference anywhere was `build_backend.ps1`'s
optional `Test-Path`-guarded jar-archive copy, and `2. Classes`/`3. Test Classes`/`4. Maven Archiver`/`5. Maven Status`
were **stale** (a one-time Jun-2 copy still holding deleted OCR + test classes). Actions (user-approved full cleanup):

- **DELETED the entire `2. Class` folder** (regenerable build output).
- **Trimmed `build_backend.ps1`** — removed the now-dead "Keep 2. Class/1. JARs in sync" block + its now-unused
  `$builtJarThin` / `$archiveDir` vars. The script still builds via Maven `target/` and deploys to
  `1. Master/3. Jar/backend.jar` (unchanged).
- **`.gitignore`** — replaced the stale pre-reorg `backend/target/classes/*` line with correct backend build-output
  ignores: `3. Backend/1. Source/target/` and `3. Backend/1. Source/2. Class/`.

**Verified:** `build_backend.ps1` re-run → BUILD SUCCESS, `backend.jar` (31.5MB) deployed to `1. Master/3. Jar`, no
`2. Class` archive step, folder not recreated.

### `3. Backend\...\11. Resources\` + pom build-cruft — 2026-06-20

Swept the backend resources folder (one file) and a related pom cleanup it surfaced:

- **DELETED `11. Resources/MANIFEST.MF`** (+ the now-empty `11. Resources` folder) — a 53-byte leftover
  (`Manifest-Version` + `Main-Class: com.fribbels.Main`) from a manual-jar era. **Unreferenced**: not a Maven resource
  dir (no `<resources>` block; default `src/main/resources` doesn't exist), and the `maven-assembly-plugin` generates
  the jar manifest itself with the same `mainClass`. Verified no script/pom/build reference.
- **Removed 3 dead bytedeco test deps from `pom.xml`** (`javacpp`/`leptonica`/`tesseract`, test scope) — they existed
  only for the OCR test deleted in the 10.Tests sweep; no code references bytedeco. Cleaner pom + no large native-lib
  downloads. `junit-jupiter-api` kept (used by `BuildScoreRankingTest`).

**Build: BUILD SUCCESS** (73 files; pom resolves cleanly without bytedeco); `backend.jar` rebuilt + deployed.

Noted (not acted — build artifacts/IDE cruft, regenerated by `clean`): stale `3. XML/bin/pom.xml` (Eclipse output
copy) and `2. Class/3. Test Classes/OptimizationRequestHandlerTest.class` (orphaned compiled class of the deleted
test). Updated the `New Bugs` test-reenablement item: bytedeco gone, junit-api + surefire already present — remaining
is just adding the JUnit 5 engine + dropping the `-Dmaven.test.skip` flag in `build_backend.ps1`.

### `3. Backend\...\10. Tests\` — folder sweep (3 files) + **BACKEND SWEEP COMPLETE** — 2026-06-20

Final backend folder. Kept **`BuildScoreRankingTest`** — a real, current, assertion-bearing test of the `buildScore`
ranking rework (`Sorter`/`TopNResults`/`StatCalculator`); verified it references only current APIs (incl. the 3-arg
`Sorter.sortHeroes` overload, which exists). Changes:

- **DELETED `DebugTest.java`** — empty `@Test public void test(){}` stub.
- **DELETED `OptimizationRequestHandlerTest.java`** (234 lines) — all 6 "tests" dead: 2 OCR tests (tesseract/leptonica
  via **bytedeco**, with hardcoded paths to the original dev's machine `C:\Users\ivanc\…`, tied to the removed OCR
  feature) + 4 **assertion-less** scratch tests that only `log`/`println`. It was the **sole bytedeco importer** that
  made the whole test module fail to compile.
- **SALVAGED** its `REQUEST_STRING` fixture → **`sampleOptimizationRequest.json`** (pure, validated JSON — 32 items,
  setFormat 1) to seed a future real handler test (origin: extracted from the deleted test, 2026-06-20).

With bytedeco gone, the test module's only remaining test compiles against current APIs — **re-enabling the suite**
(add JUnit 5 + surefire, drop `maven.test.skip`) is now viable; logged in `New Bugs` as a follow-up.

**Final build: BUILD SUCCESS** (73 source files, JDK 25); `backend.jar` rebuilt + deployed.

#### 🏁 Backend sweep complete — all folders done

`0. Main` · `1. Core` · `2. Model` · `3. DB` · `4. Handler` · `5. Request` · `6. Response` · `7. Enums` · `8. GPU` ·
`10. Tests` all reviewed (`9. Hero Library` deleted with the OCR subsystem). Source count **80 → 73** (.java):
deleted `FileIO`, `MiniOptimizationResponse`, `AllDataResponse`, `HeroStatsResponse`, `Ocr2Request`, `OcrResponse`,
`OcrEngine`, `DebugTest`, `OptimizationRequestHandler`Test (−9), with the engine's `OptimizationRequestHandler`
(−~150 lines, logging modernized) and `GpuOptimizerKernel` (2232 → 1112) the biggest cleanups. All changes
behavior-preserving; jar deployed. **Relaunch the app to load the final backend.jar** — and a GPU optimization run
would confirm the Aparapi kernels still translate (only dead/host code changed there).

### `3. Backend\...\8. GPU\GpuOptimizerKernel.java` — Aparapi kernel sweep (2 of 2) — 2026-06-20

Swept the main GPU kernel (**2232 → 1112 lines**). `run()` + `getSkillValue()` logic left untouched (Aparapi→OpenCL —
manual indexing/duplicated arithmetic/phased early-exit are mandatory). Removed only dead/host-side content
(dry-run-verified: no live code or kept-docs touched):

- **930-line trailing dead block** after the class brace — a `/* Compiled opencl OUTDATED */` C dump (~514 lines) +
  a fully commented-out `setFilters()` method (~410 lines, incl. old DEBUG prints).
- **Dead commented field-decl blocks** in the fields section: old per-skill scalar fields (`// @Constant final float
s1Rate…`), the `sumValues`/`optimizer*Filters`/`intArr` filter-experiment fields, and `// @Local …localSetsBuffer/
localStatBuffer`.
- **Constructor "Attempt at optimizing filters" scaffolding** (~76 lines of commented min/max-filter array code).
- **run() "localSetsBuffer" abandoned approach** (~38 lines, an old local-buffer set-counter superseded by the
  bitmask path) + scattered dead debug comments (`// final int localId`, `// debug[id]=…`, `// s1SelfSpdScaling=hero`,
  getSkillValue's `// effectiveDefense/realDefense` notes + `// System.out.println` debug).
- **3 live host-side `System.out.println`** (`NEW KERNEL` / `update()` / `putInitialArrays`) — removed (not converted),
  to avoid adding a `Logger` field to an Aparapi-analyzed kernel class; they were low-value lifecycle diagnostics.

**Resolved the deferred `setSolutionCounters` finding** — the field was read by `GpuOptimizerKernel` (`this.x =
request.x`) but **never written** (its only writer was the long-commented `addCalculatedFields` scaffolding) and never
used in `run()`. Removed the kernel field + assignment AND the `OptimizationRequest.setSolutionCounters` field (dead
on both sides; Gson ignores it if the frontend ever sent it — it didn't, it was server-computed).

Kept (documentation): the bit-index legend (`// 21 rage …`), the bit-marker comments
(`// final int injurySet/protectionSet/riposteSet/pursuitSet/fervorSet`), and the `// === Phase N ===` headers.

**Build: BUILD SUCCESS** (73 files, brace-balanced) — `javac` only; Aparapi translates at **runtime** on GPU use, and
no kernel logic/captured field changed, so translation is unaffected (a GPU optimization run on relaunch confirms
end-to-end). **`8. GPU` folder complete** (both kernels).

### `3. Backend\...\8. GPU\SetFormat000OptimizerKernel.java` — Aparapi kernel sweep (1 of 2) — 2026-06-20

Reviewed the setFormat-0 GPU kernel (Aparapi → OpenCL). The `run()` + `getSkillValue()` bodies are intentionally
low-level (manual flat-array indexing, duplicated arithmetic, phased early-exit `passes[id]=false; return`, no
objects/streams/exceptions) — **mandatory** for Aparapi GPU translation, left untouched. Changes (host-side / dead
only):

- Removed the **constructor `System.out.println`** kernel-creation diagnostic — fully redundant with the handler's
  `[optimizeInternal] maxPerms` log. Removed rather than converted to `logger` to avoid adding a field to an
  Aparapi-analyzed kernel class (zero-risk vs. small needless risk).
- Removed an **obsolete commented-out `setIndex`** block (the old POW_18 / 18-set formula — sibling of the POW_18
  constants already removed from `OptimizationRequestHandler`).

Kept (documentation, not cruft): the 4 commented bit-extraction markers (`protectionSet`/`injurySet`/`pursuitSet`/
`fervorSet`) — they document the **non-contiguous** `setSolutionBitMasks` bit layout (why extraction skips bits
25/26/33/34) in otherwise-cryptic shift code. No BOM.

**Build: BUILD SUCCESS** (73 files) — note this is `javac` only; Aparapi translates at **runtime** on GPU use, but
since no `run()`/`getSkillValue()` logic or kernel-captured field was touched, translation is unaffected. A GPU
optimization run on relaunch would confirm end-to-end. `GpuOptimizerKernel.java` (2232 lines) still to sweep.

### `3. Backend\...\7. Enums\` — folder sweep (8 files) — 2026-06-20

Swept the enum package. Clean Gson `@SerializedName` enums, no commented code/`System.out`/BOM. Change:

- **Removed no-op Lombok annotations** from the three **field-less** enums `SortOrder`, `HeroFilter`,
  `OptimizationColumn` — they carried `@Getter @AllArgsConstructor` (+ the two lombok imports) but have no fields, so
  Lombok generated nothing useful (the constructor equals the implicit enum default). Vestigial copy-paste from the
  field-bearing enums. Behavior-identical.

Kept as-is: `Set` (real fields incl. the new `SET_COUNT`) and `StatType` (`index` field — `getIndex()` is live at
`StatCalculator.java:448`) keep their Lombok annotations; `Material`/`Rank` were already annotation-free; `Gear` keeps
its explicit title-case `toString()` (verbose if-chain but correct and used in equipment maps/logging — not worth the
behavioral risk to refactor).

**Build checkpoint: BUILD SUCCESS** (73 files); `backend.jar` rebuilt + deployed.

### `3. Backend\...\6. Response\` — folder sweep (9 files) — 2026-06-20

Swept the response-DTO package. All are clean Lombok value classes `extends Response` (no commented code, no
`System.out`, no BOM); `Response.java` is the empty marker base (used by `RequestHandler.toJson(Response)`). Change:

- **DELETED `HeroStatsResponse.java`** — dead: **0 references** (verified incl. `com/` view via `-L`); no endpoint
  ever builds/returns it. The other 7 (`GetAllHeroes/GetAllItems/GetHeroById/GetItemById/GetResultRows/GetInProgress/
Optimization`) are all live handler responses. (`OcrResponse` was already removed with the OCR subsystem.)

**Build checkpoint: BUILD SUCCESS** (73 files); `backend.jar` rebuilt + deployed.

### `3. Backend\...\5. Request\` — folder sweep (24 files) + dead OCR subsystem removal — 2026-06-20

Swept the request-DTO package. The DTOs are clean Lombok value classes (all `extends Request`; only legit explanatory
comments, no commented-out code, no `System.out`, no BOM). Deletions:

- **DELETED `AllDataResponse.java`** — dead + misplaced: a `Response`-shaped class (`heroes`+`items`) that `extends
Request`, lives in the `request` package, and has **0 references** anywhere (verified incl. the `com/` view via
  `-L`, and no frontend endpoint). Vestige.
- **DELETED the entire dead OCR subsystem** (user-approved) — `Ocr2Request` (5.Request), `OcrResponse` (6.Response),
  and `OcrEngine` (9.Hero Library). `OcrEngine.detect()` was a stub returning `""`; nothing instantiated it, no `/ocr`
  HTTP context is registered in `Main`, and the frontend never calls it (the "Fribbels Hero Library" tab is a separate
  community-API feature). Also removed the now-empty **`9. Hero Library` folder** and its **`com/fribbels/ocr`
  symlink** (8 package symlinks remain; the `com.fribbels.ocr` package is gone). No junction-setup script exists, so
  nothing recreates it. (Git still indexes the old `src/main/java/.../OcrEngine.java` path, already deleted from disk
  — part of the standing unstaged reorg; left as-is.)

Two backend-orphaned `OptimizationRequest` fields logged in `New Bugs` rather than removed: **`inputSets`**
(`List<List<Set>>`, frontend-written but backend reads `inputSetsOne/Two/Three`) — a wire-contract field, left in
place; and **`setSolutionCounters`** — read by `GpuOptimizerKernel` but never written (its only writer was the
commented-out `addCalculatedFields` scaffolding removed in the 4.Handler sweep), so the kernel always gets `null` —
deferred to the `8. GPU` review (remove the request field + kernel field together).

**Build checkpoint: BUILD SUCCESS** (74 files = was 78 − 4 deleted classes); `backend.jar` rebuilt + deployed.
`6. Response` now has one fewer file (OcrResponse gone) and **`9. Hero Library` is fully removed** ahead of its sweep.

### `3. Backend\...\4. Handler\` — folder sweep (5 files) + 2 deferred refactors — 2026-06-20

Swept the HTTP handler layer. `SystemRequestHandler` + `HeroesRequestHandler` clean (already use `logger`, no
dead/commented code, no BOM). Reference searches done reliably against the numbered folders (see source-tree note in
the `3. DB` entry). Changes:

- **`RequestHandler.java`** — deleted the dead legacy file-IPC chain: `handleRequest`, `handleSpecificRequest` (its
  body just `throw new UnsupportedOperationException`), `readFile`, `writeFile` (0 callers — predates the HTTP
  server), plus the now-unused `java.io.File` / `java.nio.file.Files` imports. Kept the live `sendResponse` /
  `parseRequest` / `toJson`.
- **`ItemsRequestHandler.java`** — deleted dead `setItemsWithHeroes` (0 callers; no switch case routed to it).
- **`OptimizationRequestHandler.java`** (the 2217-line engine) — two-part cleanup:
  1. **Dead commented code (−126 lines):** the 53-line commented `DEBUG WEAPONS…` block _after_ the class, the
     commented `POW_18_*` constants, the `setSolutionCounters` scaffolding throughout `addCalculatedFields`, ~49
     commented `// System.out.println`, and scattered stale comments.
  2. **Logging modernization (per user call "convert to logger + remove noise"):** added a `java.util.logging.Logger`
     (matching the sibling handlers) and converted all ~41 live `System.out.println` + ~8 `System.err`/`printStackTrace`:
     per-run diagnostics → `logger.info` (`[optimizeInternal]` START/filters/perms/COMPLETE, timing, preFilter, CPU
     loop order, GPU enable, bitmask gen); verbose/per-poll → `logger.fine` (`[getResultRows]` dumps, alloc-memory,
     GPU device probing); errors → `logger.warning`/`severe`; exceptions → `logger.log(Level.…, msg, e)`. Removed pure
     noise: the 11× `"Sent response"`, `"Sent error"`, raw request-object dumps, `"EXIT"`, `"DONE"`, redundant
     `"Started optimization request"`, and the **vestigial stdout markers** `OUTPUTSTART` / `OPTIMIZATION_REQUEST_END`
     / `PROGRESS:` (confirmed **not** parsed by the frontend — `subprocess.js` only greps `BACKEND_PORT:`; the
     scanner's `DONE` is a separate Python process). `handle()` banner + `Path:` now `logger.info`, default →
     `logger.warning`, catch → `logger.log(SEVERE…)`, matching the sibling handlers. `System.gc()` left intact
     (deliberate pre-run hint).

**Two deferred `New Bugs` items resolved (spanned core/enums):**

- **`SET_COUNT` relocated** to the `Set` enum (`public static final int SET_COUNT = values().length;` = 24);
  `OptimizationRequestHandler` and `StatCalculator` now `import static com.fribbels.enums.Set.SET_COUNT` — removes the
  backwards core→handler dependency.
- **`getNewStatAccumulatorArr` eliminated** — it ignored its `accumulatorsByItemId` param and was just
  `buildStatAccumulatorArr` + a `tempStatAccArr` side-set, then `fillAccs` redundantly re-assigned the same value.
  Deleted the wrapper; `fillAccs` now calls `buildStatAccumulatorArr` directly and dropped its unused map param (7
  call sites updated). Only `fillAccs` ever used it.

Two backend-orphaned DTO fields surfaced by the dead-method removal (`Request.requestType`, `Item.heroName`) are
logged in `New Bugs` — both are frontend-written/round-tripped, so removing them is a wire-contract change, left for
a DTO pass.

**Behavior:** diagnostics now flow through `java.util.logging` (default: INFO+ → stderr, FINE suppressed) instead of
stdout — backend console output looks different but the frontend is unaffected. **Build checkpoint: BUILD SUCCESS**
(78 files, JDK 25); `backend.jar` rebuilt + deployed — relaunch to load it. Validates `3. DB` + `4. Handler` +
`StatCalculator`/`Set` together.

### `3. Backend\...\3. DB\` — folder sweep (6 files) — 2026-06-20

Swept the in-memory data layer. `ArtifactStatsDb` clean; `BaseStatsDb` already clean (1-line touch earlier from the
`SpecialStats` work). No BOM on any file; all references re-checked reliably (see the source-tree note below). Changes:

- **`HeroDb.java`** — debug-logging cleanup in `addBuildToHero`: removed the unconditional `logger.info("Done adding")`
  (fired every call, pure noise), and changed `logger.info("Found new build. Adding to hero: " + hero)` →
  `"Added new build to hero: " + hero.getName()`. The old form logged the _entire_ `Hero` via `toString()` **after**
  appending the new build, so it serialized an ever-growing object (all builds/equipment/optimizationRequest) on every
  save — heavy and useless. Now logs just the name.
- **`ItemDb.java`** — deleted the two empty no-op stubs `editItem(Item)` and `lockItem(Item)` (dead: **0 Java callers**;
  the frontend's `editItems`/`lockItems` are the _plural_ handler endpoints in `ItemsRequestHandler`, unrelated).
- **`OptimizationDb.java`** — removed 3 commented-out `// System.out.println(...)` debug lines (2 in `getRows`, 1 in
  `sort`); cleaned `setDone(boolean v){done=v;}` → idiomatic `setDone(final boolean done){this.done=done;}`.
- **`TopNResults.java`** — deleted the dead `mightKeep(long)` lock-free pre-gate (**0 callers**). It's deliberately
  obsolete, not a missing optimization: the retention basis is now `buildScore` (needs the build's final target-aware
  stats), which **can't** be computed before building the `HeroStats`, so there's nothing to pre-gate — confirmed by
  the explanatory comments at `OptimizationRequestHandler.java:1238-1242` and `:1416-1419` ("…can't pre-gate before
  the HeroStats build the way the old priority sum could. topN.offer() still rejects sub-threshold builds lock-free").
  Also fixed stale `priority`→`buildScore` terminology in the class javadoc + the heap inline comment (the heap
  comparator and the retention-basis comment already say buildScore; the prose lagged).

Cross-file: all 6 classes are the live data layer (verified `OptimizationDb`'s public API, `TopNResults`/`setLiveTopN`/
`getBestSoFar`/`offer` all used by `OptimizationRequestHandler`). Benign inconsistency left as-is (intentional, perf):
`ItemDb.getAllItems()` returns the live list while `HeroDb.getAllHeroes()` returns a copy.

**Source-tree correction (resolves the long-running "hardlinked tree search is unreliable" confusion):** the numbered
folders are the REAL dirs; `com/fribbels/<subpkg>` are **directory symlinks/junctions** to them (`ocr→9. Hero Library`),
and only `com/fribbels/Main.java` is a true hardlink. Search tools skip junctions by default, so pointing ripgrep/`grep`/
`find` at `com/fribbels` (what caused past false-negatives) finds nothing — search the **numbered folders** instead, or
use `-L`/`--follow`. Subpackage files are single real files (edits always hit both views; no relinking needed — only
Main.java can break). Memory `reference-java-dual-source-tree` rewritten to match. No JAR rebuild done yet (deferred to
end-of-backend-sweep, per the build-deferral plan).

### Backend build checkpoint — `0. Main` + `1. Core` + `2. Model` compile clean — 2026-06-20

Ran `build_backend.ps1` mid-sweep (Java has no per-file syntax check like JS `node --check`, so a compile checkpoint
after the substantive refactors). **BUILD SUCCESS** — 78 source files compiled with `javac [debug release 25]`
(JDK 25), tests skipped. Validates all backend changes so far: `SpecialStats` param-removal + `BaseStatsDb` call,
`Sorter` DRY rewrite, `StatCalculator` de-commenting, `Mod` setStat helper, `Hero` param-removal, `HeroStats`
charset, and the `FileIO` + `MiniOptimizationResponse` deletions (78 files = was 80, minus the 2 deleted classes —
no dangling refs). **`backend.jar` was rebuilt + deployed** to `1. Master\3. Jar\backend.jar`; behavior-preserving,
but relaunch the app to load it. Remaining backend folders (`3. DB`–`9. Hero Library`) still to sweep; a final
build will follow.

### `3. Backend\...\2. Model\` — folder sweep (19 files) — 2026-06-20

Swept the whole model package. 16 are clean idiomatic Lombok value/data classes (no commented code, no debug, no
BOM, hardlinks intact). Changes:

- **DELETED `MiniOptimizationResponse.java`** (both hardlinked copies) — dead: **0 references** anywhere, a vestige
  of the removed `FileIO.writeMiniOptimizationResponsesToFile` file-IPC. Untracked; verified 0 refs remain.
- **`Mod.java`** — removed commented-out `// System.out.println(...)` debug in `toString()`; switched `toString()`
  from per-call `new Gson()` to a `private static final Gson GSON` (consistent with `Item`/`HashItem`, and
  `Mod.toString()` runs in the `HeroStats.getBuildHash` loop, so it avoids per-call allocation).
- **`Hero.java:101`** — `public java.util.List<String> targetSets;` → `List<String>` (the import already exists;
  every other field uses the short form).

Dead-class check: `PassesContainer` (OptimizationRequestHandler), `MergeHero` (ItemsRequestHandler/MergeRequest),
`HashItem` (Item.getHash) all confirmed used. `Item` was a false-positive on the scan (its `cc=1` was a legit
`priorityScore` doc comment, not dead code). Hardlinks re-verified for Mod/Hero post-edit; no BOM. 18 files remain.

Then applied the 3 optional cleanups too (behavior-preserving, verified): **HeroStats** `getBuildHash` →
`getBytes(StandardCharsets.UTF_8)` (explicit charset); **Mod** `modifyAugmentedStats` → extracted a `setStat(stats,
statType, statValue)` helper (clear = `setStat(originalType, 0)`, apply = `setStat(type, value)`; 2×11 → 11 cases);
**Hero** dropped the unused `skill` param from `calculate{Support,Crit,HitMulti}` + all 18 call sites (the _used_
`skill` param of `getSkillOptionsByIndex` left intact). Hardlinks synced, no BOM. Maven build deferred to end of
backend sweep.

### `3. Backend\...\1. Core\` — folder cross-file pass complete — 2026-06-20

All 4 files individually swept (FileIO deleted; SpecialStats collapsed; Sorter DRY-refactored; StatCalculator
de-commented). Folder-level pass: **hardlinks intact** for all 3 remaining files (numbered inode == `com/fribbels`
inode), **no dead classes** (StatCalculator → Main/OptimizationRequestHandler/HeroesRequestHandler/test; Sorter →
OptimizationDb/test; SpecialStats → BaseStatsDb), consistent package + 4-space + comment-clean. Two low-severity
cross-folder findings logged to New Bugs (both touch `4. Handler`, deferred to that review): `getNewStatAccumulatorArr`
unused param + redundant caller double-assign, and `StatCalculator`'s backwards `SET_COUNT` import from the handler
layer. `1. Core` done.

### `3. Backend\...\1. Core\StatCalculator.java` — removed all commented-out code — 2026-06-20

The core stat-computation engine. Per user choice ("remove all commented-out code"), stripped every commented-out
code block — **no live formula touched** (verified). Removed:

- Old superseded stat formulas (the pre-accumulator `atk/hp/def/cr/cd/eff/res/spd` block + old `dac` calc).
- Old skill-value formulas (superseded by the `getSkillValue()` calls).
- Old artifact-stats fetch (superseded by `hero.artifactHealth/artifactAttack`).
- Commented `System.out.println` debug in `getSkillValue`.
- The 2 explanatory blocks: the `/* */` damage-formula derivation notes (the `1.871` factor) and the `bs`↔frontend
  formula mapping. (Doc comments on _live_ code — field docs, target-bonus method explanations — were kept; those
  aren't commented-out code.)

Method: the 5 `//`-only dead blocks removed via content-matched Edit (the live math is never in the match string,
so it can't be altered); the lone `/* */` block removed via content-anchored `sed` (whitespace-tolerant; it's the
only block comment). Verified on the compiled `com/fribbels` copy: **0 dead markers, 0 block comments**, all 4 key
formula anchors present, all 8 methods present, no BOM, hardlink synced. The IDE auto-reformatted the file (comment
reflow / if-return wrapping) mid-edit — cosmetic, the user's formatter config. Maven build deferred to end of the
backend sweep.

### `3. Backend\...\1. Core\Sorter.java` — DRY refactor (de-duplicated ASC/DESC) — 2026-06-20

Sorts optimization results (used by `OptimizationDb` lines 133/247/307 + `BuildScoreRankingTest`). Was ~240 lines
of near-identical ASC/DESC switch duplication — every column case written twice, DESC being the same getter +
`.reversed()`. Refactored per user choice:

- Extracted `comparatorFor(column, spdEffWeight)` — a single column→`Comparator<HeroStats>` switch (38 cases),
  returning null for an unknown column.
- `sortHeroes` now validates order (`INVALID ORDER`), fetches the comparator (`INVALID COLUMN` if null), and sorts
  with `comparator.reversed()` for DESC. Original error precedence (order-then-column) preserved.
- Removed the per-sort debug `System.out.println("SORTING HEROES BY ...")`.

Behavior verified identical: all **38** column→getter mappings cross-checked against the original ASC switch (exact
match, incl. `FINALSPEED`→`getSpd` with its explanatory comment and `SPDEFF`→weighted `comparingDouble`). The 3-arg
overload (used by the test) is unchanged. **266 → 114 lines**, single source of truth — eliminates the "add a
column to one block but forget the other" bug class. Hardlink preserved (Write); `com/fribbels` copy verified; no
BOM. Maven build deferred to end of backend sweep.

### `3. Backend\...\1. Core\SpecialStats.java` — removed dead code + collapsed no-op stubs — 2026-06-20

SpecialStats is live (`BaseStatsDb.getBaseStatsByName` → `setScBonusStats`). Cleaned per user choice (collapse):

- Removed **~270 lines of commented-out dead code** — old hardcoded per-hero special-stat overrides (Angelic
  Montmorancy, Captain Rikoris, …) for 5★/6★, superseded by the data-driven `hero.bonusStats.override*` path
  (the only live logic).
- Removed the two no-op helpers `setScBonusStatsFiveStar`/`setScBonusStatsSixStar` (both reduced to `return hero;`
  once the comments went; no external callers — only the internal star dispatch) plus the `stars` dispatch.
- Dropped the now-unused `stars` param from `setScBonusStats`; updated the sole caller `BaseStatsDb.java:60`
  (`setScBonusStats(response, stars)` → `setScBonusStats(response)`). `stars` is still used in BaseStatsDb for the
  5★/6★ base-stat selection (line 43), so no unused-var there.

Net: `setScBonusStats(hero)` now just applies the bonusStats override fields and returns the hero. **310 → 39 lines.**
Hardlinks: Write preserved SpecialStats's link; Edit preserved BaseStatsDb's this time (the file tools' link-breaking
is inconsistent — always check). Verified both `com/fribbels` copies share the inode + carry the changes; no leftover
`SixStar`/`FiveStar` refs or 2-arg calls tree-wide (Grep tool); no BOM. Maven build deferred to end of backend sweep.

### `3. Backend\...\1. Core\FileIO.java` — DELETED (dead code) — 2026-06-20

Removed the entire `com.fribbels.core.FileIO` class (both hardlinked copies: `1. Core/FileIO.java` +
`com/fribbels/core/FileIO.java`). Verified dead: the only `FileIO` mention in the whole backend was its own class
declaration — 0 callers of any of its 5 methods (`readFile`, `writeFile`, `writeJsonToFile`,
`writeMiniOptimizationResponsesToFile`, `writeString`), never instantiated. It was a vestige of the old file-based
`response.txt` IPC; the live `response.txt` path is handled directly in `RequestHandler.java`
(`new File("response.txt")`), not via FileIO. Both copies untracked (reorg) — no git action; no compile impact
(nothing references it). User-approved. (The one latent nit it had — `writeString`'s `toString()` not specifying
UTF-8 — is moot now; would've been harmless on JDK 18+ anyway since the default charset is UTF-8.)

### `3. Backend\...\0. Main\Main.java` — comment accuracy + hardlink relink — 2026-06-20

First file of the Java backend sweep. Backend entry point (DB setup, port bind 8130–8139, HTTP server + 4
handlers). Reviewed correct: the port-retry loop matches its "8130-8139" error message, thread count is
`max(10, cores*2)`, server lifecycle + shutdown hook are sound, and the `System.exit(1)` trailing `return` is
harmless defensive code.

- **Stale comment fixed**: line 66 claimed the port is printed "as FIRST stdout line so the frontend can read it."
  The real mechanism (verified): frontend `subprocess.js` runs `new RegExp(/BACKEND_PORT:(\d+)/).exec(stdoutBuffer)`
  — a regex match on the whole stdout buffer (30s watchdog; `8130` fallback in `api.js`), so line position is
  irrelevant. Reworded to describe the regex match instead of "FIRST line."
- **Dual-source-tree hardlink**: the Edit tool broke the `0. Main/Main.java` ↔ `com/fribbels/Main.java` hardlink
  (temp-file+rename → new inode; the _compiled_ `com/fribbels` copy stayed stale on the old inode). Relinked via
  `ln -f "0. Main/Main.java" "com/fribbels/Main.java"`; verified identical inode (link count 2) + the change is in
  the compiled copy. Updated the dual-source-tree memory: the Edit tool now ALWAYS breaks the link → must relink
  after every Java edit.

No BOM. Comment-only change (no recompile needed); the Maven build is deferred to the end of the backend sweep per
the post-change QA-sweep policy.

### Re-synced renderer `node_modules` to manifest (uuid patch) — 2026-06-20

Audited `2. Frontend/1. Source/node_modules` against its `package.json` (per user request). One drift found:
`uuid` installed `14.0.0` but declared `^14.0.1` (14.0.1 is the npm `latest`; node_modules trailed by one patch).
Ran `install_frontend.ps1` → `npm install --ignore-scripts --legacy-peer-deps` reported **"changed 1 package"**
(uuid 14.0.0 → 14.0.1), 0 vulnerabilities; transient `package-lock.json` removed; `installedTransitives`
regenerated (56 transitives / 26 direct — content unchanged, only the snapshot `_comment` date refreshed to
2026-06-20). Re-audit = **fully in sync**: 82 top-level (26 direct + 56 transitive), 0 direct mismatches, 0
snapshot drift, 0 listed-but-absent, 0 extras, form-data override honored (4.0.6). No manifest dep edits — the
range was already correct; only node_modules was behind. Validates the regen-installed-transitives script (56/56
exact).

### Deleted stale orphan bundle `5. Dev Only\renderer.dev.js` — 2026-06-20

A 7.2 MB webpack dev bundle left at the OLD output location (`5. Dev Only/`, beside `main.dev.js`, dated Jun 2),
from before the dev-renderer output path moved to `2. Frontend/1. Source/renderer.dev.js` (current; dated Jun 20,
regenerated every `yarn dev` via the `writeToDisk` filter). Verified orphaned: the sole loader is `app.html`'s
`require('../renderer.dev.js')` → `2. Frontend/1. Source/renderer.dev.js`, and webpack's dev config outputs only
there — nothing references the `5. Dev Only/` copy. Untracked, so deleted outright (rebuilds from source if ever
needed). This is the exact file the (now-corrected) `.prettierignore` path used to point at — see the DLL-removal
entry. `5. Dev Only/` now holds only `main.dev.js` (the real main-process source).

### Removed the dev DLL — replaced with webpack 5 filesystem cache — 2026-06-20

Resolves the "Dev DLL ineffective" open bug by removing the mechanism entirely (user choice: modernize over
preserve). The DLL was a webpack-4-era dev rebuild-speed optimization that webpack 5's built-in persistent cache
supersedes — and it was doubly broken: it prebundled the **root** manifest deps (main-process / build tooling:
body-parser, electron-\*, node-abi, …) instead of the renderer's deps (confirmed by reading the generated
`renderer.json` manifest), AND the `DllReferencePlugin` `context` (`4. Both/dll`) didn't match the DLL build
context (`1. App/`), so references couldn't resolve. Net: a wasted `build-dll` on every dev start for zero speedup.

Changes:

- **Deleted** `4. Both/1. Webpack/webpack.config.renderer.dev.dll.js` + the generated `2. Frontend/2. DLL/` folder.
- **`webpack.config.renderer.dev.js`**: removed the DLL-missing auto-build check, the `dll`/`manifest`/
  `requiredByDLLConfig` vars, the `DllReferencePlugin`, and the now-unused `fs`/`chalk`/`execSync` imports; added
  `cache: { type: 'filesystem', buildDependencies: { config: [__filename] } }` (caches to
  `node_modules/.cache/webpack`, already gitignored).
- **`package.json`**: removed the `build-dll` script + the `&& yarn build-dll` step from `postinstall`.
- **Ignore/config files**: dropped `2. Frontend/2. DLL` from `.gitignore`, `.prettierignore`, `eslint.config.mjs`,
  `tsconfig.json`, `tsconfig.eslint.json`. While in `.prettierignore`, fixed a pre-existing bug — it ignored
  `5. Dev Only/renderer.dev.js` (wrong path; the bundle is at `2. Frontend/1. Source/renderer.dev.js`, so Prettier
  would have tried to format the 7.8 MB bundle) — and dropped two stale `renderer.prod.js` lines (already covered by
  `8. DIST`). Normalized both tsconfigs to 2-space (were 4-space; rest of the repo's JSON is 2-space).

Verified: `node --check` + a require-load of the dev config (`cache.type=filesystem`, `DllReferencePlugin` absent,
no load error → `baseConfig`/`webpack`/`webpack-merge` all still resolve), eslint 0, prettier clean on all changed
files, no BOM. No `app.html` `<script>` referenced the DLL. The deleted dll config was untracked (reorg); the DLL
folder was untracked+ignored. **Pending:** a dev relaunch (`yarn dev`) to confirm first build + incremental rebuild
through the new filesystem cache.

### `1. App\.gitignore` — fixed stale ERB build-artifact ignore paths — 2026-06-20

The "App packaged" block still listed the original electron-react-boilerplate `app/` layout
(`app/main.prod.js`, `app/renderer.prod.js`, `app/style.css` + `.map`s, bare `dist`/`dll`/`main.js`) —
none of which match the current numbered-folder output paths, so the real build artifacts weren't ignored.
Verified the actual webpack outputs and replaced the block:

- **main:** `webpack.config.main.prod.js` (output.path `1. App/`, filename `./2. Frontend/1. Source/main.prod.js`)
  → `2. Frontend/1. Source/main.prod.js` (+ `.map`).
- **renderer/css/assets:** `webpack.config.renderer.prod.js` (output.path `…/8. DIST`, `renderer.prod.js` +
  MiniCssExtract `style.css` + asset-module fonts/images) → ignore whole `2. Frontend/1. Source/8. DIST/`.
- **dev renderer:** `webpack.config.renderer.dev.js` (output `renderer.dev.js`; `devServer.devMiddleware.writeToDisk`
  writes it to disk; `app.html` loads it via `require('../renderer.dev.js')`) → `2. Frontend/1. Source/renderer.dev.js`.
- **dev DLL:** `webpack.config.renderer.dev.dll.js` (dist `…/2. DLL`, `renderer.dev.dll.js` + `renderer.json`)
  → ignore whole `2. Frontend/2. DLL/`.

Annotated each rule with its source config. Also **`git rm --cached`** (staged, files kept on disk) the two
artifacts that had silently become tracked when their output paths moved off the ignored `app/` location:
**`2. Frontend/1. Source/main.prod.js`** (stale bundle from the pre-sweep `main.dev.js`) and
**`2. Frontend/1. Source/renderer.dev.js`** (7.8 MB dev bundle, regenerated every `yarn dev`). ERB's original
intent was to ignore both. `git check-ignore -v` confirms all artifact paths now resolve to the new rules.
LF preserved; staged not committed.

Aside (not acted on): a completeness scan for other tracked artifacts surfaced that the repo is mid-migration —
~2,910 tracked-but-deleted old-structure paths and ~4,122 untracked new files (most of `1. App/`), only 69 staged.
That is the intentional numbered-folder reorg, left for the user to stage/commit wholesale; the `.gitignore`
fixes above ensure artifacts stay excluded when that happens. The two scan hits `css/style.css` and root
`main.dev.js` are old reorg locations (now `2. CSS/style.css`, `5. Dev Only/main.dev.js`), NOT artifacts — left alone.

## 2026-06-19

### `5. Dev Only\main.dev.js` — debug logging + dead deprecated option — 2026-06-19

The Electron main process (window creation, menu, IPC, auto-updater; compiled to `main.prod.js` for prod). Already
eslint 0 / prettier-clean / node 0 from the prior sweep + the earlier DevTools-title fix; no TODO/commented-code.
Review-level cleanups (linters don't catch these):

- **Debug `console.log` → `electron-log`.** `electron-log` (`log`) is already imported and set as the autoUpdater
  logger, so raw stdout debug was inconsistent. Removed the pure-noise startup marker `console.log('main.dev.js')`;
  converted the 3 auto-updater diagnostics (`'DOWNLOADED'`+data on update-downloaded; `'TEST UPDATES'`+updates in
  the `test` ipc; updates in the `check` ipc) to `log.info(...)` — routed to the proper file+console facility with
  level control. Net: **0 raw `console.*`** in the file.
- **Removed dead `enableRemoteModule: true`** (×2 in `webPreferences`). Electron removed that option in v14; Electron
  42 ignores it. Remote access is provided by `@electron/remote` via `remoteMain.enable(mainWindow.webContents)`
  (unchanged), so it was inert config.
- Left intact (harmless boilerplate, consistent with the webpack configs): the vestigial `E2E_BUILD`/`ERB_SECURE`
  conditions and the documented empty `installExtensions` stub (devtools-installer intentionally skipped). The
  earlier DevTools-title fix (`openDevTools({ mode: 'undocked', title: 'Developer Tools' })`) is still in place.

node 0, eslint 0, prettier clean, CRLF preserved, no BOM (302 → 296 lines).

**Follow-up 2026-06-20:** removed the now-redundant line-1 `/* eslint global-require: off, no-console: off */`
directive (ERB-era cruft). The flat config sets `no-console: 'off'` globally and there are no `console.*` calls
left after the prior pass, and `global-require` isn't enabled at all (not in the config nor `@eslint/js`
recommended) — so the inline override suppressed nothing. Verified eslint still 0, prettier clean (296 → 294 lines).

### `4. Both\2. Build\1. Scripts\` — removed 3 orphan scripts + swept the 6 live ones — 2026-06-19

Build-helper scripts folder. Cross-checked every script's callers (package.json scripts, webpack configs, PS1/BAT).

- **Deleted 3 orphaned scripts** (refs=0 in live code; only referenced in the ignored `_pre-modernize-backup\`):
  - `ElectronRebuild.js` — only caller was the renderer `postinstall` removed earlier today; the root manifest uses
    the `electron-rebuild` npm CLI directly.
  - `BabelRegister.js` — superseded by `node -r @babel/register` (the npm package); webpack now loads its configs as
    native CommonJS.
  - `CheckBuildsExist.js` — only used by the removed **testcafe E2E** scripts (test stack already gone).
  - (All 3 were untracked → plain delete, no git impact.)
- **Swept the 6 live scripts** (`CheckNativeDep`, `CheckNodeEnv`, `CheckPortInUse`, `CheckYarn`, `CopyAssets`,
  `DeleteSourceMaps`) — all node 0, no BOM, CRLF:
  - `CheckNativeDep.js`: unused `catch (e)` → optional `catch {`; **fixed the stale ERB warning text** (referenced
    `"./frontend"` / `"./frontend/package.json"` / `cd ./frontend` — wrong for this layout) → now points at the root
    `1. App/package.json` vs renderer `2. Frontend/1. Source/package.json` + `install_frontend.ps1`.
  - The other 5 were already correct/functional — `prettier --write` only.
- `prettier --write` on all 6; `regen-installed-transitives.js` (added earlier) already clean.

Result: folder = 6 live scripts + regen; all **eslint 0 / node 0 / prettier-clean**, CRLF preserved. Ties off the
`electron-rebuild` removal (the ElectronRebuild.js/BabelRegister.js orphans it left behind are now gone too).

### Renderer manifest — removed broken/vestigial `electron-rebuild` + `postinstall` — 2026-06-19

`2. Frontend\1. Source\package.json` (the relocated renderer manifest) had a `scripts` block:
`"electron-rebuild": "node -r ../../4. Both/2. Build/scripts/BabelRegister.js ../../4. Both/2. Build/scripts/ElectronRebuild.js"`

and `"postinstall": "yarn electron-rebuild"`. **Triple-broken + dead:**

- Path points to `4. Both/2. Build/scripts/` but the folder is `1. Scripts` (numbered) — doesn't exist.
- The spaced paths are **unquoted**, so a shell would split them — it could never run.
- **0 native `.node` modules** in the renderer tree → nothing to rebuild.
- Runs in **no** real flow: `install_frontend.ps1` installs with `--ignore-scripts`; electron-builder packages from
  the **root** manifest. (This broken `postinstall` is what errored when a plain `npm install` was attempted.)
- The **root** `1. App\package.json` already has a _working_ `electron-rebuild` (the `electron-rebuild` npm CLI,
  devDep `^3.2.9`) for native rebuilds — so the renderer's custom duplicate was redundant.

**Removed the entire `scripts` block** (user-approved). Verified: JSON valid, no `scripts` key, prettier-clean,
webpack still derives 26 externals from the manifest, install_frontend.ps1 unaffected (never invoked it). A plain
`npm install` no longer fails on the broken postinstall.

**Flag (not removed):** `4. Both\2. Build\1. Scripts\ElectronRebuild.js` (custom rebuild wrapper) now appears
**orphaned** — its only caller was this renderer postinstall (the root uses the `electron-rebuild` CLI directly, not
this wrapper). Candidate for removal in a later build-script pass; verify no other caller first.

### Webpack-emitted assets removed from git — output-root fonts/SVGs — 2026-06-19

The renderer webpack output root (`2. Frontend\1. Source\`) had accumulated hash-named **emitted asset** cruft
(from `type: 'asset'` font/SVG modules across multiple build-hash eras). These are build artifacts, not source —
source fonts live in `node_modules` (`@fontsource`/`@fortawesome`), source images in `3. ASSETS`; dev serves emitted
assets from webpack-dev-server **memory** (`writeToDisk` only writes `renderer.dev.js`), prod emits to `8. DIST`.

- **Deleted 3 untracked orphan `.woff2`** physically on disk (`ce9a3fa…`, `cfbad32…`, `f276979…`) — newer-build
  orphans never committed. (User asked what they were → confirmed WOFF2 web fonts, then deleted.)
- **`git rm --cached` 30 tracked-but-already-deleted-on-disk emitted assets** at the output root: 24 fonts
  (`.woff2/.woff/.ttf/.eot`) + 6 hash-named `.svg`. All were committed by old builds then cleaned off disk
  (tracked `D`); this stages their removal from version control (index-only, no disk change). Verified all 6 root
  SVGs were hash-named (no source SVG at the root) before ignoring.
- **`.gitignore`**: added an "emitted assets at the renderer output root" block —
  `2. Frontend/1. Source/*.{woff2,woff,ttf,eot,svg}` (separate lines). Confirmed it ignores emitted fonts/SVGs but
  does **not** catch `renderer.dev.js` or `package.json` at that root (those stay tracked — the project still
  commits the dev bundle; that convention was left untouched).

Net: 0 tracked emitted assets remain at the output root; 30 deletions staged (commit when ready); future emitted
fonts/SVGs won't be re-committed. Pure build-artifact cleanup — no source or runtime impact.

### `7. PY\2. Scapy` dead mirror removed + Python tool-cache gitignore — 2026-06-19

Reviewing `7. PY\2. Scapy\1. Core\__init__.py` confirmed it's **verbatim third-party Scapy 2.5.0 source** (GPL,
© Philippe Biondi), and the whole `2. Scapy` tree is a **dead, unused mirror**: 408 files / ~9.2 MB, **untracked**
in git, folder named `2. Scapy` (so `import scapy` can't resolve to it), no `sys.path`/PYTHONPATH wiring,
not referenced anywhere, and not shipped (electron-builder `extraFiles` doesn't include `7. PY`). scanner.py imports
the **system-installed** Scapy (the documented importer prereq — verified present: scapy 2.7.0). Did NOT lint/format
the vendored source (it should track upstream, not diverge — and it's dead).

- **Deleted the entire `7. PY\2. Scapy` folder** (user-approved) — ~9.2 MB freed; `7. PY` now holds only
  `1. Scanner`. Pure filesystem delete (untracked → no git impact). scanner.py unaffected (system Scapy).
- **Cleaned my own tool artifacts** from the scanner-review passes: removed the `.mypy_cache/` and `__pycache__/`
  created under `7. PY\1. Scanner\1. Core\` by the mypy/py_compile runs, and added `**/.mypy_cache/`, `.ruff_cache/`,
  `__pycache__/` to `1. App\.gitignore` (next to the existing `.eslintcache`) so they can't be committed.

### `4. Both\1. Webpack\*.js` (5 configs) + eslint ignore fix — 2026-06-19

Swept the webpack build configs (base, main.prod, renderer.dev, renderer.prod, renderer.dev.dll). All node-clean,
no BOM, CRLF; no stale path refs (the earlier `base.js` manifest-path fix was the only one). ERB-derived boilerplate.

- **Real bug — over-broad ESLint ignore.** `eslint.config.mjs:18` had `'**/*.prod.js'` (intended for the _generated_
  bundles `main.prod.js`/`renderer.prod.js`) but the glob also silently excluded the **source** configs
  `webpack.config.main.prod.js` and `webpack.config.renderer.prod.js` from linting. Narrowed to `'**/main.prod.js'` +
  `'**/renderer.prod.js'` (matches the bundles, not `webpack.config.*.prod.js`, mirroring the existing
  `'**/renderer.dev.js'` line). The two now-lintable configs are already clean (verified `--no-ignore`).
- **`main.prod.js`** — removed a dead commented-out `// devtool: … : 'none'` line (superseded by `devtool: false`;
  `'none'` is the pre-webpack-5 form).
- **`renderer.dev.dll.js`** — fixed a copy-paste-wrong comment ("NODE_ENV should be production" sitting above a dev
  DLL that sets `NODE_ENV: 'development'`).
- `prettier --write` on all 5 configs **and** `eslint.config.mjs` (the latter had one pre-existing long line);
  verified eslint.config still loads + lints (exit 0). CRLF preserved, no BOM.

Result: 5 configs + eslint.config.mjs all eslint 0 / node 0 / prettier-clean. **Flagged, not changed (dev-build
internals on a working app — see New Bugs):** the dev DLL's `DllReferencePlugin` context mismatch and its reading of
the _root_ package.json deps. Left the ERB `E2E_BUILD`/`ERB_SECURE` env defaults and vestigial SASS loaders alone
(harmless boilerplate; stripping them risks the prod/package build).

### `7. PY\1. Scanner\1. Core\scanner.py` — Py2→Py3 cleanup + dead code — 2026-06-19

The Python gear-scanner (Scapy packet capture on TCP 3333/5222 → reassemble by ACK → hex to stdout; spawned by the
Electron subprocess layer). 88-line Py2-era script; compiles under Py3.14 but carried cruft. No Python linter
installed (ruff/black/flake8/pylint absent) → manual review + `python -m py_compile` (passes before & after).

- **Removed unused imports** `io`, `json` (were `import io,sys,json,os`).
- **Removed dead globals/locals**: `prevAcks` (computed from `conf.ifaces` then never read), `existingIpIds` /
  `existingTcpSeqs` (referenced only by commented-out code), and `currSeq` (assigned, never used — code uses
  `packet[TCP].seq` directly).
- **Removed commented-out code**: `# packet.show()`, the two `existingIpIds`/`existingTcpSeqs` dedup blocks (an old
  strategy superseded by the `loads` payload-hash dedup), and the `# if 'F' in packet[TCP].flags` block.
- **Dropped the Py2/3 hex fallback**: `finalBuffer.hex()` always works in Py3; the `except: x.encode('hex')` branch
  was both dead and broken in Py3 (iterating `bytes` yields ints). Now just `print(finalBuffer.hex())`.
- **Bare `except:` → `except Exception:`** (×2: the hex try, removed; the sniff thread).
- **Fixed stale comment**: said "Omitting sniff() iface parameter to force all interfaces" but the code passes
  `iface=get_working_ifaces()` — rewrote to match (sniff all working interfaces; ports 3333 + 5222).
- **Style**: removed C-style trailing `;` (×7); `prn=lambda x: check_packet(x)` → `prn=check_packet`.
- The vendored `7. PY\2. Scapy` dead-mirror lib was not touched (third-party; known stale per memory).

py_compile OK, 88 → 64 lines, no BOM, CRLF preserved. (scanner.py is untracked in git, like the rest of the
not-yet-committed `6. JSON`/`7. PY` trees.)

**Follow-up tooling pass (same day — user installed the Microsoft Python VS Code extensions: black, flake8,
pylint, isort, mypy at `F:\VSCode-Data\extensions`).** Re-ran with the real tools (invoked via each extension's
bundled libs since they're not on PATH):

- **Converted `from scapy.all import *` → explicit imports** (`IP, Raw, TCP, TCPSession, get_working_ifaces,
sniff`). Now that scapy is importable here I verified all 6 resolve (`python -c "from scapy.all import …"`), so
  the F403/F405 wildcard warnings are gone with **no runtime risk** — this supersedes the "kept wildcard" note
  above. Grouped stdlib-first per PEP8 and dropped `import time` (flake8 **F401**, an unused import the manual pass
  missed).
- **black** (the formatter) applied: double quotes, 2 blank lines between defs, wrapped the long `sniff()` call,
  final newline. CRLF preserved. `black --check` now "would be left unchanged" (a manual format is a no-op).
- **flake8** clean (exit 0). Added repo-root **`.flake8`** (`max-line-length = 88`, `extend-ignore = E203, W503`)
  so flake8 agrees with black; placed at the repo root so it's discovered from any cwd (flake8 searches cwd-upward,
  and the VS Code workspace root is unknown).
- **pylint 5.43 → 9.13/10** (pragmatic, user's call): added a module docstring, `currAck`→`curr_ack` /
  `finalBuffer`→`final_buffer` (snake_case), `no-else-return` refactor, suppressed the **scapy `E0611` false
  positive** (`# pylint: disable-next=no-name-in-module` — scapy's dynamic exports defeat static analysis) and the
  **intentional broad-except** (`disable=broad-exception-caught` + rationale: a failed capture must not crash the
  daemon thread). Then (user opted in) added concise one-line docstrings to all 4 functions (`try_buffer`,
  `check_packet`, `terminate`, `thread_sniff`), clearing the last `C0116` warnings.

**mypy pass (user's editor flagged 3 mypy errors that CLI flake8/pylint/black don't catch):**
`scapy.all has no attribute "IP"/"TCP"` (`attr-defined` ×2 — scapy's dynamic exports defeat mypy's static view,
same root cause as the pylint suppression) + `Need type annotation for "acks"` (`var-annotated`). Fixed: wrapped the
scapy import and added `# type: ignore[attr-defined]`, and annotated `acks: dict[int, list]` / `loads: dict[str,
bool]`. **Gotcha:** the explanatory comment briefly contained the literal `pylint:` — pylint parses _any_ `# …pylint:`
as a directive, throwing a bogus `E0011` and dropping the score to 8.91; reworded to `pylint's …`.

Final: **mypy clean, pylint 10.00/10, flake8-clean, black-clean** (`--check` = "would be left unchanged"),
py_compile OK, CRLF, no BOM, 97 lines.

**Addendum (user request):** appended a "Reference notes" comment block (→ 128 lines) preserving the scanner-relevant
bits of `2. Personal\scraps.txt` — the captured-packet MessagePack format (`user_id`/`name`/`info{type,code}` +
2 truncated raw examples) and the downstream JS `combine()` reassembly (group-by-ack / sort-by-seq / dedup, which
mirrors `check_packet`+`try_buffer`) plus the manual single-ack one-liner. Kept lines ≤88 and avoided
tool-directive substrings (`type:`/`pylint:`) so it stays mypy/pylint/flake8/black clean. Non-scanner scraps
(heroData/artifactData cleaners, SQL, Camilla blob, spirit-RNG sim) intentionally not included.

### `6. JSON\3. TRANSLATION\locales` (i18n locales) — validated + prettier — 2026-06-19

Folder review of the i18n locale tree. Confirmed this is the **live** tree: `getLocalesPath()` (files.js:120-141)
resolves here, and electron-builder ships it via `build.extraFiles` (`./2. Frontend/1. Source/6. JSON/3.
TRANSLATION/locales/**`). 9 languages (dev, en, en-US, fr, ja, ko, ru, zh, zh-TW).

- **9 `translation.json`** (translation data, ~70-83KB each; `dev` is a 24-byte placeholder): all **valid JSON**,
  no BOM. Translation _content_ not second-guessed (translator data). `prettier --write` applied — content-safe
  (verified the only non-whitespace change was one stray blank line in ja; prettier can't alter JSON values/keys).
- **7 `gridlocale.js`** (AG-Grid locale objects, `global.AG_GRID_LOCALE_*`, `require`d at runtime by i18n.js):
  node 0, **eslint 0**, no BOM; `prettier --write` (4→2 indent + trailing comma/semicolon/final-newline — formatting
  only).
- **`*.missing.json`** (i18next `saveMissing` runtime dumps): left untouched — gitignored earlier today.
- **EOL:** all 16 normalized to **LF**. These files had mixed endings (LF first line / CRLF body), so
  `endOfLine: auto` resolved to LF — which is the canonical target per the `.gitattributes` `eol=lf`. (Uniformly-CRLF
  files elsewhere stay CRLF under auto.) Content fully preserved.
- The known orphaned "Java 8" key (6 non-EN locales) lives in these files — already tracked in New Bugs, not touched.

All 16 valid/parse + prettier-clean.

**Locale move finalized in git (per user: the tree was moved `1. Master\2. Data\locales` → `6. JSON\3. TRANSLATION`
"for organization").** The new tree was untracked and the old tree was tracked-but-deleted-on-disk (move not yet
recorded in git). Finalized: `git rm -r --cached "1. App/1. Master/2. Data/locales"` (old, 0 files on disk) +
`git add "…/6. JSON/3. TRANSLATION/locales"` (new). Git recorded 5 as renames + the rest as add/delete pairs (the
prettier reformat dropped some below the rename-similarity threshold); **0 `.missing.json` staged** (held by the
gitignore). The live translations are now version-controlled at their canonical home; the old location is removed
from git. **Staged** (not committed) — finalizes on the next commit. This resolved the dual-locale-tree flag.

### Runtime artifacts gitignored — disk cache + i18next missing-key dumps — 2026-06-19

Triggered by reviewing `6. JSON\2. CACHE\cache\artifactdata.json`. That file (and its 5 siblings, ~940KB total) is
the **live disk cache** — `Files.getCachePath()` resolves to `2. Frontend\1. Source\6. JSON\2. CACHE`, and
`diskCache.js` + the hero/artifact/community/RTA services read+write it at runtime, re-fetching from the server if
absent (`diskCache` `mkdir`s the `cache/` dir). It was **valid JSON, no BOM, but untracked AND not gitignored** —
so a `git add .` would commit churning regenerable data. (Cache files are machine-generated — NOT prettier'd/edited.)

- **`1. App\.gitignore`** — added two rules:
  - `2. Frontend/1. Source/6. JSON/2. CACHE/cache/` (runtime disk cache)
  - `**/translation.missing.json` (i18next `saveMissing` dumps, written at runtime to `Files.getLocalesPath()`)
  - Verified via `git check-ignore`; the cache dir no longer appears in `git status`.
- **Untracked the stale tracked `.missing.json`:** 9 files under `1. Master\2. Data\locales\*` were tracked but
  already deleted on disk (git status `D`). `git rm --cached` (index-only, non-destructive, no commit) → now **0
  `.missing.json` tracked**, staged as deletions. The 9 runtime-written copies in the `6. JSON\3. TRANSLATION`
  source tree were untracked already and are now ignored. **Confirmed the 9 real `translation.json` files are
  untouched** (still tracked) — only `*.missing.json` was targeted.

Note: this **staged** 9 deletions in the git index (the rest of the sweep is unstaged); they finalize on the next
commit. No edits to `artifactdata.json` itself (valid generated data).

### `installedTransitives` snapshot — automated regeneration — 2026-06-19

The renderer manifest's `installedTransitives` field is a documentation-only snapshot (npm ignores it) that the
`_comment` said to "regenerate after each install" — but there was no tool, so it was hand-maintained and could
drift. User asked to automate it (chose "script + auto-run in install_frontend.ps1").

- **New script** `4. Both\2. Build\1. Scripts\regen-installed-transitives.js` (plain CJS, self-locating via
  `__dirname`): reads the renderer manifest, enumerates `node_modules` (expanding @scopes, skipping dot-dirs),
  subtracts the 26 direct deps, records each remaining package's installed version, and rewrites the
  `installedTransitives` block in place. Preserves the file's existing EOL (CRLF/LF) and emits prettier-clean JSON
  (2-space); the `_comment` self-documents with the run date. Guards on missing `node_modules`.
- **`install_frontend.ps1`** now runs `node <regen script>` after a successful `npm install` (placed after the
  try/finally, so it only runs on success and after the electron-stub cleanup — electron isn't counted).
- **Verified:** script run wrote 56 transitives / 26 direct; manifest stays valid JSON, v1.12.0, CRLF preserved,
  **prettier-clean**; webpack still derives 26 externals; `install_frontend.ps1` parses; the `.js` is node-clean +
  eslint 0 + prettier-clean.

Net: the snapshot can no longer drift — it's rebuilt from `node_modules` on every install, and can be refreshed
on demand with `node "4. Both/2. Build/1. Scripts/regen-installed-transitives.js"`. (Reminder: this only refreshes
the _documentation_ field; actual transitive **versions** still update via their parent deps / `npm update` /
`overrides`, never by hand-editing this block.)

### Renderer manifest relocated — dropped the `6. JSON\1. LOCK\2. JSON\` indirection — 2026-06-19

User-approved structural simplification ("did it for structure, not important anymore"). The renderer manifest no
longer lives in a buried numbered-folder path that `install_frontend.ps1` had to copy into place each run; it now
lives **in place** next to the renderer source / `node_modules` / `renderer.dev.js`.

- **Moved** `2. Frontend\1. Source\6. JSON\1. LOCK\2. JSON\package.json` → `2. Frontend\1. Source\package.json`
  (byte-identical copy verified; v1.12.0). **Removed** the now-empty `6. JSON\1. LOCK\` folder. Kept
  `6. JSON\2. CACHE` (runtime data caches) and `6. JSON\3. TRANSLATION` (i18n locales) — both load-bearing.
- **`webpack.config.base.js`** (line 9): `require('…/6. JSON/1. LOCK/2. JSON/package.json')` →
  `require('../../2. Frontend/1. Source/package.json')`. This is build-critical — webpack derives `externals` from
  the manifest's `dependencies`. **Verified:** loading the actual config yields **26 externals** (matches the 26
  direct deps), and the relative require resolves from the config's own dir.
- **`install_frontend.ps1`**: removed the copy step and the post-install **deletion of the manifest** (it used to
  copy→install→delete the temp `package.json`, which is why git showed `1. Source\package.json` as deleted). Now it
  installs in place (`$pkg = $sourceDir\package.json`), removing only the transient `package-lock.json` + any stray
  electron peer-dep stub. **Verified** `$pkg` resolves (`Test-Path` = True).
- **Docs:** updated all `DEPENDENCY-INVENTORY.md` references (manifest path/heading/link, the install-flow
  description, the webpack-base description, pre-release-pins + checklist), and removed the two **archival
  lockfile** subsections it documented under `…\1. LOCK\1. LOCK\` — those files did not actually exist (pre-existing
  doc staleness) and the parent `1. LOCK` is now gone.
- No runtime consumer of the renderer manifest (updater.js reads `app.getVersion()`). Grep confirms **no remaining
  code references** to the old path (only intentional "moved/removed" historical notes in the inventory doc; the
  `renderer.dev.js` bundle still has stale refs but regenerates on build).

**Needs user verification on relaunch:** the manifest is now physically present at `2. Frontend\1. Source\` during
the webpack build (previously it was deleted before building). Node module resolution is unaffected (node_modules is
the resolver root regardless) and nothing imports the package by name, and the webpack require + externals were
verified — but a `yarn dev` rebuild + launch is the definitive confirmation.

**Flag (pre-existing, not fixed):** `DEPENDENCY-INVENTORY.md` is broadly stale beyond this change — it still lists
deps not in the real 26-dep manifest (React 19, enzyme, node-fetch, express, jimp, server…). Needs a separate full
refresh pass.

### App version drift — reconciled to 1.12.0, single-sourced via app.getVersion() — 2026-06-19

Fixes the 3-way version drift surfaced during the renderer-manifest review (was: renderer manifest 1.12.0 / root
`1. App\package.json` 1.0.0 / updater.js hardcoded 1.10.0). Canonical version chosen: **1.12.0** (user-approved;
highest, already in the renderer manifest).

- **`1. App\package.json`** (the electron app manifest — `main: ./5. Dev Only/main.dev.js`, what electron-builder +
  `app.getVersion()` read in both dev and packaged builds): `version` 1.0.0 → **1.12.0**. The 1.0.0 was never
  bumped, so releases were being tagged 1.0.0 while the UI claimed 1.10.0.
- **`updater.js`**: replaced the hardcoded `const currentVersion = '1.10.0'` with a single source of truth —
  `remote.app.getVersion()` (via `@electron/remote`, already used in 6 renderer files) wrapped in try/catch with a
  `'1.12.0'` literal fallback. Now the displayed version (`: v…`) and the update-check comparison can't drift from
  the manifest again. Verified electron loads `1. App\package.json`, so `app.getVersion()` returns 1.12.0.
- Renderer manifest (`6. JSON\1. LOCK\2. JSON\package.json`) already 1.12.0 — unchanged. All three now agree.

updater.js: node 0, eslint 0, prettier clean. `1. App\package.json`: valid JSON, prettier clean.

**Follow-up noted (New Bugs):** `Updater.showNewFeatures` still hardcodes "New in v1.10.0" + the v1.10.0 feature
list. settings.js shows it **once** when stored `settingVersion` ≠ `getCurrentVersion()` (then persists the new
version @483), so the next launch will show the stale v1.10.0 popup once. Did NOT relabel it to 1.12.0 — that would
misattribute v1.10.0's features to 1.12.0; the changelog content needs real 1.11/1.12 notes at release time. The
`currentVersion` arg passed at settings.js:400/404 is ignored by `showNewFeatures()` (harmless dead arg).

### `6. JSON\1. LOCK\2. JSON\package.json` (renderer manifest) — reviewed, NO changes; dep audit clean — 2026-06-19

The renderer's canonical manifest (`poge7optimizer`, regenerated by install_frontend.ps1; no persistent lock).
**Reviewed clean — no edits made:** valid JSON, `prettier --check` already passes (no formatting drift), no BOM,
CRLF (fine under `endOfLine: auto`).

- **Dependency audit — zero unused.** Cross-checked all 27 `dependencies` against actual usage. 17 are JS
  `import`/`require`d; the other 10 are used via non-JS mechanisms and confirmed live:
  CSS/HTML — `@fontsource/fira-sans-condensed` (style.css), `@fortawesome/fontawesome-free`, `animate.css`,
  `pretty-checkbox` (app.html); i18next global-`<script>` plugins — `i18next-browser-languagedetector`,
  `i18next-http-backend`, `i18next-chained-backend`, `i18next-localstorage-backend` (app.html, used as
  `globalThis.i18next*` in i18n.js); jQuery plugin — `multiple-select` (optimizerTab.js/itemsTab.js); main process —
  `update-electron-app` (main.dev.js). Matches the prior "nothing missing" audit.
- `installedTransitives` (custom field, npm-ignored, `_comment` documents it) and `overrides.form-data ^4.0.6`
  (security pin) left as-is — intentional.
- **Noted, not fixed:** `string-similarity ^4.0.4` is deprecated upstream but still live (utils.js `stringDistance`);
  replacing it is a separate task. And a **3-way version drift** (see New Bugs) surfaced here.

No changes applied (file already clean).

### `5. TS\1. TS\globals.d.ts` — re-sync with inputHandler.js + unused disable + prettier — 2026-06-19

Ambient `declare global { var X: any }` block mirroring the globals inputHandler.js assigns to `globalThis` (so
`yarn tsc` + the IDE recognise them). It had **drifted** out of sync. node/parse fine, no BOM; **1 ESLint warning**.

- **Removed unused blanket `/* eslint-disable */`** (line 1) — eslint reported it as an unused directive (the file
  has no problems without it: `no-explicit-any` is off, ambient `declare var`s aren't flagged by no-unused-vars).
- **Removed 2 stale declarations** no longer registered in inputHandler.js: `Logger` (logger.js was deleted earlier
  this sweep) and `Grid` (appears only in inputHandler comments now — no `globalThis.Grid =`).
- **Added 6 missing declarations** that inputHandler.js _does_ register: `ArchetypeStore`, `ArchetypeScorer`,
  `ArchetypeTab`, `FlatStatCalibration` (the `5. Archetype Tab` modules), `HeroGearMatcher`, and `createGridCompat`
  (the AG-Grid v35 compat shim). Verified against the actual `globalThis.X =` lines (114, 135, 150-153).
- **Modernized the header comment** (`global` → `globalThis`; note it serves tsc + the IDE).
- `prettier --write` (4-space → 2-space). EOL left CRLF by `endOfLine: auto`.
- **Cross-check:** re-ran the declared-vs-registered diff after editing — **empty both ways** (58 globals, perfectly
  in sync with inputHandler.js).

eslint 0 (was 1 warning), prettier clean, CRLF (preserved), no BOM.

**`5. TS` folder complete** (declarations.d.ts + globals.d.ts). **Folder cross-check: `npx tsc` (noEmit, strict,
skipLibCheck) exits 0 with no output** — confirms the type layer is healthy: the `tinycolor2` ambient shim resolves
(tinygradient types OK) and the re-synced globals type-check cleanly. So `yarn test-all`'s `yarn tsc` step is green.

### `5. TS\1. TS\declarations.d.ts` — prettier only (verified live & necessary) — 2026-06-19

TypeScript ambient-declarations file (33 lines): `declare module '*.css'` + an ambient `tinycolor2` module shim.
First file of `5. TS` — investigated whether the whole TS tier is vestigial after the React/TS-stack removal and
the `index.tsx`→`init.js` entry move. **Conclusion: live and required**, not dead:

- **No `.ts`/`.tsx` source remains** (only the 2 `.d.ts`), and the webpack build is babel-only — but `tsc` is still
  wired (`package.json`: `"tsc": "tsc"`, `"test-all": "yarn lint && yarn tsc && yarn build"`), so the `.d.ts` are
  the ambient-type layer for `yarn tsc` + the IDE. (The `index.tsx` strings inside `renderer.dev.js` are a stale
  pre-rebuild bundle artifact, not live source.)
- **The `tinycolor2` shim is the only source of those types**: `@types/tinycolor2` is not installed and tinycolor2
  ships no types, yet tinygradient (used in optimizerGrid/heroesGrid/itemsGrid/multiOptimizerTab) references
  `tinycolor2` in its own `.d.ts`. Removing the shim would break `yarn tsc` ("Cannot find module 'tinycolor2'").
- **`declare module '*.css'`** backs the webpack CSS imports (e.g. `init.js`).
- eslint already clean (flat config lints `.ts` via the typescript-eslint block; `no-explicit-any` is off, so the
  shim's `any` index signatures are fine). Only change: `prettier --write` (4-space → 2-space). EOL left CRLF by
  `endOfLine: auto`; content unchanged.

eslint 0, prettier clean, CRLF (preserved), no BOM. (Did NOT run full `yarn tsc` — will offer it as the `5. TS`
folder cross-check once globals.d.ts is also done.)

### `7. Gear Analysis Tab\gearScorer.js` — lint (unused globals + dead destructure bindings) — 2026-06-19

The tiered scoring engine — an IIFE that exposes `globalThis.GearScorer` (@1130), consumed by gearAnalysisTab.js.
Loaded 3rd in the app.html Gear-Analysis block (after the constants + rules it reads off globalThis). node 0,
no BOM; **5 ESLint warnings**.

- **Removed the whole `/* global ITEM_SUBSTAT_STAT_WEIGHTS, ARCHETYPE_RULES, OFFICIAL_ARCHETYPE_RULES */`** (3
  warnings) — all three are read via `globalThis.X` (`globalThis.ITEM_SUBSTAT_STAT_WEIGHTS` @83/98,
  `globalThis.OFFICIAL_ARCHETYPE_RULES` @187/195, `globalThis.ARCHETYPE_RULES` @188/197); the bare names appear
  only in the header doc-comment + one log string, so the directive was dead (`no-undef` is off).
- **Removed 2 unused `toStat` destructure bindings** (the other 2 warnings) from the two
  `const { modGS: bestModRaw, fromStat, toStat, options } = _calcBestModGS(...)` sites (speed-arch + standard-arch
  branches). Only `bestModRaw`/`fromStat`/`options` are consumed; the per-option `toStat` lives inside `options`.
  Left intact all the _real_ `toStat` usages inside `_calcBestModGS` / `_formatGroupedModHint` (return field,
  `key.split('|')`, hint strings).
- `prettier --write` (formatting; EOL left CRLF by `endOfLine: auto`). 1 `console.error` (legit load-order
  warning), no debug logs, no TODOs, no commented-out code, no eslint-disables. Header's "Google Sheets project
  (Code.js)" note left as accurate provenance.

node 0, eslint 0 (was 5 warnings), prettier clean, CRLF (preserved), no BOM.

**`7. Gear Analysis Tab` folder complete** — all 4 files swept (epicSevenGearConstant → archetypeRules → gearScorer
→ gearAnalysisTab, the app.html load order).

**Cross-file pass (folder):** verified the global dependency chain. Cross-referenced every `globalThis.X` _read_ in
gearScorer.js + gearAnalysisTab.js against every `globalThis.X =` _definition_ in the folder — all in-folder
consumed globals are defined in-folder (constants/rules provide; scorer/tab consume). The only external reads are 6
real renderer modules — `Api`, `DarkMode`, `HeroData`, `HtmlGenerator`, `Notifier`, `Reforge` — all confirmed
exposed as globals via `6. Shared/1. Core/inputHandler.js`. No missing, orphaned, or typo'd globals. Load order in
app.html (7836-7839) matches the dependency direction.

### `7. Gear Analysis Tab\gearAnalysisTab.js` — stale arg bug + lint + dead code — 2026-06-19

The Gear Analysis tab controller — an IIFE (`(function(){ 'use strict'; … })()`, module-scoped, exposes only
`globalThis.refreshGearAnalysis`), loaded last in the app.html Gear-Analysis block. node 0, no BOM; **5 ESLint
warnings** + the long-known stale `getBaseStatsByStars` call.

- **Fixed stale 3-arg `getBaseStatsByStars` call** (`openItemModal`): `getBaseStatsByStars(item.equippedByName,
true, 6)` → `getBaseStatsByStars(item.equippedByName, 6)`. The function is `(name, stars)` (heroData.js:320) —
  the correct call elsewhere is itemsGrid.js:686 `getBaseStatsByStars(item.equippedByName, 6)`. The bad call put
  `true` in `stars` and dropped the real `6`. **Benign in effect** (the fn only special-cases `stars === 5`;
  `true` falls through to the same 6-star branch `6` would), but wrong/confusing code — now matches the canonical
  call.
- **Removed the whole `/* global GearScorer, Api, Notifier */`** (3 unused-global warnings) — all three are read
  via `globalThis.X` (e.g. `globalThis.GearScorer` @44, `globalThis.Api` @1268/1413, `globalThis.Notifier` @1414);
  the bare names appear only inside log strings, so the directive was dead (`no-undef` is off, so no decl needed).
- **Removed 2 dead functions** (the other 2 warnings), both verified zero-reference in the file and in HTML:
  - `buildSubstatsCell(tr, item, useReforged)` (41-line table-cell render helper, never called).
  - `closeSidebar()` (trivial dead wrapper around `closeItemModal()` — leftover from when the analysis panel was
    a standalone sidebar; the modal now closes via `closeItemModal`, and `showSidebar` only fills the modal panel).
- `prettier --write` (formatting; EOL left CRLF by `endOfLine: auto`). No debug `console.log` (all 5 `console.*`
  are legit warn/error), no TODOs, no commented-out code, no eslint-disables.

node 0, eslint 0 (was 5 warnings), prettier clean, CRLF (preserved), no BOM.

### `7. Gear Analysis Tab\constants\epicSevenGearConstant.js` — lint + dead code + stale comments — 2026-06-19

Plain-`<script>` global data file (gear constants: `ITEM_MAIN`, `SUBSTAT_ROLL_RANGES`,
`ITEM_MODIFICATION_ROLL_RANGES`, etc.), loaded **first** of the Gear-Analysis block per app.html
(`2. Frontend/1. Source/1. HTML/app.html` lines 7836-7839: epicSevenGearConstant → archetypeRules → gearScorer →
gearAnalysisTab). node 0, no BOM; **2 ESLint warnings** going in.

- **Removed 2 dead no-op vars** (`var ARCHETYPE_RULES = globalThis.ARCHETYPE_RULES;` /
  `var SCORING_CONFIGS = globalThis.SCORING_CONFIGS;`, ex-lines 1142/1148 = the 2 eslint warnings). This file loads
  _before_ archetypeRules.js, so `globalThis.ARCHETYPE_RULES`/`SCORING_CONFIGS` are `undefined` here, the locals
  were never read, and (unlike every other constant) there was no `globalThis.X = X` re-export — pure vestige.
  Confirmed the real owners are archetypeRules.js (`globalThis.SCORING_CONFIGS` @3876, `ARCHETYPE_RULES`) and the
  consumer is gearScorer.js. Replaced with a pointer comment.
- **Modernized the Apps-Script-era header comment**: removed "Apps Script" reference and the wrong load-order
  claims (`"1. Epic Seven Gear Constant.js" ensures alphabetical load order`, `before Archetype Rules.js and
Code.js`) → accurate note that order is fixed by the app.html `<script>` sequence + the real file names.
  Condensed the fluffy "OPTIMIZATION STATUS"/"MEMORY OPTIMIZATION" (`-50%`/`-66%`/"V8 optimizations") blocks into
  factual implementation notes (kept the shared-reference + freeze facts).
- **Commented-out reforge code → prose** (`// const canReforge = Item_level === 85;` /
  `// const isReforged = Item_level === 90;` → a sentence describing the level→reforge-state rule).
- `prettier --write` (formatting; EOL left CRLF by the new `endOfLine: auto`). Data values untouched.

node 0, eslint 0 (was 2 warnings), prettier clean, CRLF (preserved), no BOM.

### Repo EOL policy — `.gitattributes` (canonical LF) + prettier `endOfLine: auto` — 2026-06-19

**Root cause:** git `core.autocrlf=true` with **no `.gitattributes`** → files check out as CRLF on Windows, but
the prettier config (`1. App/package.json`) implicitly wanted LF → every checked-out file perpetually failed
`prettier --check` on line-endings alone, and the QA sweep had been silently force-converting each file to LF.
Surfaced while sweeping `archetypeRules.js`; user chose **both** fixes.

- **Added `/.gitattributes`** (repo root) — `* text=auto eol=lf` (canonical LF in git + working tree, overriding
  autocrlf), `*.bat`/`*.cmd` pinned `eol=crlf` (Windows scripts), `*.sh` `eol=lf`, and explicit `binary` rules for
  images/fonts/jar/exe/dll/node/archives/media (svg left as text — it's XML). Verified via `git check-attr`:
  `.js`→lf, `.bat`→crlf, `.png`→binary.
- **Set prettier `"endOfLine": "auto"`** in `1. App/package.json` (next to `singleQuote: true`) — prettier now
  preserves the file's native EOL instead of flagging it. Verified: `prettier` on a 1148-CRLF-line file emits 1161
  CRLF lines (preserved) and only re-wraps long lines (no content change).
- **No diff noise:** of 133 tracked files showing modified, **0** are EOL/whitespace-only — `.gitattributes`
  introduced no phantom renormalization diff (autocrlf already stored LF in the index).

Net: line-endings no longer fight prettier. Going forward the sweep no longer force-converts EOL per file; git
canonicalizes to LF on commit. (Optional later: a one-time `git add --renormalize . && commit` would flip the
existing CRLF working-tree files to LF immediately — deferred; it's a large changeset best done on a clean tree.)

### `7. Gear Analysis Tab\constants\archetypeRules.js` — EOL normalize (verified clean) — 2026-06-19

First file of the last renderer-JS folder (`7. Gear Analysis Tab` — plain `<script>` globals loaded via
app.html, NOT webpack-bundled; `var X` at top level **is** the global the other Gear-Analysis scripts consume,
so `var`→`const` would break exposure — left as-is). 4024-line archetype-scoring-rules data file:
`OFFICIAL_ARCHETYPE_RULES` + per-archetype tier arrays, each exposed via `globalThis.X = X`.

- Reviewed clean: node 0, **eslint 0** (every `var` set-array is consumed), 0 `console.`, no dead/commented code,
  no TODO. Data values are the user's domain (recently hand-edited — "small change to the original") and were
  not second-guessed.
- Only change: `prettier --write` — file was **CRLF** with minor formatting drift; normalized to **LF** +
  prettier-clean. Prettier is semantic-preserving (never alters values / key order / array order); node + eslint
  confirm. Data + the user's recent edit intact. (File is **untracked** in git, so no diff was available to
  preview the reformat.)

node 0, eslint 0, prettier clean, LF, no BOM.

**Repo-wide flag (EOL config):** git `core.autocrlf=true` + no `.gitattributes` → files check out as CRLF on
Windows, but prettier's `endOfLine` is `lf`, so checked-out files perpetually re-flag in `prettier --check`. The
other 3 Gear-Analysis files (`epicSevenGearConstant.js`, `gearScorer.js`, `gearAnalysisTab.js`) are likewise
**untracked + fully CRLF**. → **RESOLVED repo-wide same day** via `.gitattributes` + prettier `endOfLine: auto`
(see the entry above); EOL no longer needs per-file normalization.

### `6. Shared\4. UI\4. Renderer\gridRenderer.js` — lint + debug logs + setData drift — 2026-06-19

AG-Grid render helpers (`renderSets`, `renderStar`, `arrowKeyNavigator`; the latter is live in 4 files →
`navigateToNextCell` runs on grid navigation). 4-space; node + no BOM going in; 2 ESLint warnings.

- Removed 2 stale `eslint-disable` directives (`@typescript-eslint/no-use-before-define`, `no-console` — both
  off; the helpers are hoisted function declarations, so no real use-before-define).
- Removed 2 debug `console.log`s in `navigateToNextCell` (`customGridGetter`; and `params, grid` which fired on
  **every** cell navigation). Kept the `console.warn` that surfaces a missing grid.
- **Refactored `fourPieceSets`** (13-entry hardcoded Set) to derive from setData —
  `new Set([...FOUR_PIECE_CODES].map((c) => \`${SET_CODE_TO_DISPLAY[c]}Set\`))` — same fix as statPreview, so
  neither can drift from setData/rtaStats/communityBuilds.
- `prettier --write` (4→2 reindent).

node 0, eslint 0 (was 2 warnings), prettier clean, no BOM, `console.log` ×0 / `console.warn` ×1.

### `6. Shared\4. UI\3. i18n\i18n.js` — lint + dead code + modernize — 2026-06-19

i18next initialization. node + prettier clean, no BOM going in; 3 ESLint warnings. The messiest of the UI files.

- Removed the stale `/* eslint-disable prefer-const, no-var, block-scoped-var, no-undef */` (all 4 rules are
  off/absent in the flat config → unused directive); added an accurate `/* global Files, i18next, translateElement */`.
- Removed the commented-out backend-config block (the old localStorage-backend setup) inside `backend:`, keeping
  the live `loadPath`/`addPath`.
- **Modernized the `languageChanged` handler:** `function`→arrow, `var`→`const` (×3), collapsed the do-nothing
  `if (lang == 'en') { if (text_en) {} }` to an early `return` (also drops the undeclared `text_en` global), and
  dropped the unused `forEach` params. Behavior-identical (en → no-op; non-en → scan + log).
- **Removed 2 dead unreachable functions** — `fillMissingStrings`, `clearlocalCache` (module-local, not
  exported/used; confirmed 0 refs).
- Converted the anonymous `export default {…}` to `const I18n = {…}; export default I18n;` (matches the other
  modules; `.default` consumers unchanged).

node 0, eslint 0 (was 3 warnings), prettier clean, no BOM. i18next init untouched (only commented config removed).

### `6. Shared\4. UI\2. Display\updater.js` — dead code + lint + prettier — 2026-06-19

Version / auto-update management (`Updater`; currentVersion 1.10.0). 4-space; node + no BOM going in; 2 ESLint
warnings.

- **`catch (_e)` → `catch`** at 2 sites — the config's `varsIgnorePattern: '^_'` doesn't cover caught errors
  (`caughtErrors` defaults to `'all'`, separate option), so the `_e` bindings were still flagged; optional-catch
  resolves it.
- **Removed dead `global.ipcRenderer = ipcRenderer`** — zero consumers (updater's own ipc calls use the local
  `const { ipcRenderer }`; optimizerTab/subprocess use `electron.ipcRenderer` directly; app.html has none).
- **Removed a ~23-line commented-out dead block** in `checkForUpdates` (the old GitHub-releases-API update check).
- `prettier --write` (4→2 reindent).

Kept the Release/Patch checklist + TODO comments (maintainer docs) and `global.TEST = false` (read by heroData's
`globalThis.TEST`; the checklist-documented test flag). node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\4. UI\2. Display\statPreview.js` — dead comments + prettier — 2026-06-19

Before/after stat-preview display (`StatPreview.draw`; renders stat diffs + set icons). 4-space; node + eslint
clean, no BOM going in.

- Removed a commented-out `// console.log("RenderSets images", …)` debug line + a stray orphaned `// 38821f`
  comment (a lone hex color).
- `prettier --write` (4→2 reindent).

node 0, eslint 0, prettier clean, no BOM.

**Drift removed (per user "sure"):** replaced the 13-entry hardcoded `fourPieceSets` with one derived from setData
— `[...FOUR_PIECE_CODES].map((c) => \`${SET_CODE_TO_DISPLAY[c]}Set\`)`(new import of the single-source-of-truth
setData) — so it can no longer drift from rtaStats/communityBuilds. Verified the derived list equals the old 13
exactly (order is irrelevant — it's only a`.includes` membership test for sorting 4-piece sets first). node 0,
eslint 0, prettier clean, no BOM.

### `6. Shared\4. UI\2. Display\selectors.js` — dead comments + prettier — 2026-06-19

multipleSelect setup for the optimizer's set/main/hero selectors. 4-space; node + eslint clean, no BOM going in
(this is also where the customFilter breadcrumbs were removed during the utils.js sweep).

- Removed 5 commented-out dead lines: a commented `// hideOptgroupCheckboxes: true` option + 4 commented-out
  old-approach code lines (a `setSelects` example, an `Object.assign` refresh call, and 2 alternative
  `// const selects = $('#optionsExcludeGearFrom')...` lines).
- `prettier --write` (4→2 reindent).

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\4. UI\2. Display\htmlGenerator.js` — lint error + dead comments + prettier — 2026-06-19

Item-panel / tooltip HTML generator (`HtmlGenerator`; live). 4-space; node + no BOM going in; **1 ESLint error**.

- **`no-useless-assignment` (error):** `let maxSpeed = 0` in `statToText` was overwritten in both if/else branches
  before its only read (line ~131) — changed to `let maxSpeed;`.
- Removed 2 commented-out debug lines (`// console.warn("WSS TO TEXT", …)` in `wssToText`,
  `// console.log(modifier, …)` in `modify`).
- `prettier --write` (4→2 reindent + de-aligned `huntImageBySet` + collapsed stray blank lines; ~963 cosmetic
  groups).

node 0, eslint 0, prettier clean, no BOM. (`escAttr` correctly escapes the inline `onclick` handler args;
those handlers reference Locator/EnhancingTab/OptimizerTab/HtmlGenerator as runtime globals inside HTML strings —
not lint-checked, fine.)

### `6. Shared\4. UI\1. Components\tooltip.js` — dead comments + prettier — 2026-06-19

tippy.js tooltip definitions for the optimizer UI. 4-space; node + eslint clean, no BOM going in.

- Removed 3 commented-out dead blocks: the old `#forceModeTooltip` and `#forceTooltip` tippy calls (those
  elements no longer exist in app.html — verified 0 matches; force mode was removed) + a commented-out "Only maxed
  gear" option line inside the options tooltip. All live tooltips preserved.
- `prettier --write` (4→2 reindent).

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\4. UI\1. Components\settings.js` — lint + dead comment + prettier — 2026-06-19

Settings load/save (`settings.ini`). 4-space; node + no BOM going in; 3 ESLint warnings. All `/* global */` names
used.

- **Unused `catch (e)` → `catch`** at 3 sites (the two identical "Unable to create folder" catches in
  load/saveSettings + the settings-parse catch). Kept the one catch that uses `e` (`_uploadCacheFile`, `${e}`).
- **Removed a stale commented-out color block** — 8 `// "settingX": "#..."` lines whose hex values no longer even
  match the live `getDefaultSettings` defaults.
- `prettier --write` (4→2 reindent).

node 0, eslint 0 (was 3 warnings), prettier clean, no BOM.

**Vestigial chain removed (per user "sure"):** dropped the dead `settingArchetypes: GearRating.getDefaultArchetypes()`
from `getDefaultSettings` — confirmed no reader (archetypes live in ArchetypeStore/e7-archetypes.json; the Java
backend already gets settings without it on every normal save, since saveSettings dropped it) — and removed
`GearRating` from settings.js's `/* global */`. That left `GearRating.getDefaultArchetypes()` with zero callers,
so removed it from **gearRating.js** too, along with its now-orphaned `import { DEFAULT_ARCHETYPES }`
(archetypeStore.js still imports that named export, so defaultArchetypes.js stays needed). Kept the rationale
comments documenting the migration. Both files: node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\4. UI\1. Components\notifier.js` — prettier (verified correct) — 2026-06-19

AWN (awesome-notifications) wrapper (`Notifier.info/success/quick/error/warn`; used in 15 files). Reviewed clean —
sound logic (i18next-translated; `error`→AWN `alert`, `warn`→`warning`), no console/disables/dead code, node +
eslint clean, no BOM going in. Only change: `prettier --write` (4→2 reindent), no logic change.

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\4. UI\1. Components\dialog.js` — lint cleanup + dead-code removal — 2026-06-19

The big edit-gear / hero-details / mod-targets dialog module (6779 lines). node + no BOM going in, but **19 ESLint
warnings**. All resolved:

- **Header:** removed 3 unused `/* global */` names (`keepGroup`, `ignoreGroup`, `modifyGroup`) + 4 stale block
  `eslint-disable` directives (`@typescript-eslint/no-use-before-define`, `no-restricted-syntax`,
  `consistent-return`, `no-param-reassign` — all off/satisfied).
- **Dead consts removed:** `SLOT_PRIORITY_SUBSTATS` (superseded by the inline `SLOT_CATS` in
  `editSlotPrioritiesDialog`), `setCountsByIndex`, `setTotalByIndex` (unused empty objects).
- **Unused `catch (e)` → `catch`** at 2 `/* ignore */` blocks; removed an unused
  `// eslint-disable-next-line @typescript-eslint/no-unused-vars` on `styler(_row)` and another on the (used)
  `getStarsHtml(hero, _heroInfo)`.
- **3 dead functions removed (~263 lines total, verified zero call sites anywhere — HTML included):**
  `generateSkillOptionsHtmlOLDWITHDAMAGECALC` (~239-line legacy duplicate of the live `generateSkillOptionsHtml`),
  `getEeHtml`, `getModTargetsHtml`. The live functions interleaved between them (`getImprintHtml`, `getStarsHtml`,
  `_buildArchScoreSection`, etc.) were preserved.

6779→6433 lines. node 0, **eslint 0** (was 19 warnings), prettier clean, no BOM. Prettier `--write` applied per
user — an unusually large but purely cosmetic diff (~1234 groups / ~617 lines, including collapsing the blank gaps
left by the dead-code removal); no logic change.

### `6. Shared\4. UI\1. Components\darkmode.js` — dark-mode speed icon bug + prettier — 2026-06-19

Light/dark toggle (swaps `darkThemeCss` + ~22 filter-icon `src`s per branch + each grid's dark mode). 4-space
indented; node + eslint clean, no BOM going in.

- **Bug fix:** in the DARK branch the Speed filter icons used `./assets/statspd.png` (the plain icon) while every
  other stat used the `_dt` dark-theme variant — and assets.js maps Speed→dark as `statspd_dt.png`. So in dark
  mode the speed filter icon rendered as the wrong (non-dark) variant. Changed both (main + sub stat) to
  `statspd_dt.png`. All three speed assets exist; the light branch already correctly used `statspddark.png`.
- `prettier --write` (full 4→2 reindent). Logic unchanged.

node 0, eslint 0, prettier clean, no BOM.

**DRY refactor applied (per user "sure"):** collapsed the two ~22-line branches into data-driven loops — two
tables, `STAT_ICONS` (11 stat base-names; both `#mainStat…`/`#subStat…` set via `${base}${dark ? '_dt' : 'dark'}.png`)
and `TOGGLE_ICONS` (7 selectors via `${base}${dark ? '_dt' : ''}.png`). `toggle()` now reads the checkbox once, sets
`darkThemeCss` via `!dark`, loops the two tables, and calls each grid's `toggleDarkMode(dark)`. **145→61 lines,
behavior-identical** — and the Speed bug can't recur (Speed obeys the same suffix rule as every other stat).
node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\4. UI\1. Components\colorPicker.js` — dead code + prettier — 2026-06-19

Theme-color customization UI (`ColorPicker`; live — registered + initialized). 4-space indented; node + eslint
clean going in (the `catch (e)` blocks all use `e` for `console.error`), no BOM.

- Removed a commented-out dead-code block (an old loop-based `addEventListener` approach referencing nonexistent
  `label` / `value[]` — long superseded by the `settingsToChange.forEach`).
- `prettier --write` (full 4→2 reindent). Logic unchanged (node 0 + eslint 0 confirm).

node 0, eslint 0, prettier clean, no BOM.

**Follow-up applied (per user "go ahead"):**

- **DRY:** added `_rebuildUserGradient()` + `_redrawGrids()` helpers and replaced the 4 inline userGradient
  rebuilds and the 4 grid-redraw blocks. The 3 change-handler redraws were `try { non-optional grid access } catch
{ console.error(e) }`; they now use `_redrawGrids()` (optional chaining — skips not-yet-built grids), which drops
  the moot error logging and matches what `redraw()` already did. Behavior-equivalent (present grids redraw,
  missing skipped). The one-time initial `userGradient` definition stays inline (it must exist before the helper
  can mutate it).
- **`LightenDarkenColor` robustness:** padded the hex with `.padStart(6, '0')` so a near-zero channel can't drop
  leading zeros and yield a malformed short hex. (Value is always ≤ 0xFFFFFF, so padStart(6) is exact.)

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\4. UI\1. Components\assets.js` — prettier reindent (verified correct) — 2026-06-19

Asset-path tables + dark-mode getters (`Assets.*`; used widely — optimizerTab, fribbelsLibrary, multiOptimizerTab,
…). **Verified correct + complete:** `assetsBySet` has all 24 sets, the element/class/gear/stat maps are complete,
`assetsByStatDt` (dark) parallels `assetsByStat`, and the `DarkMode`-gated getters are sound. node + eslint clean,
no BOM going in; nothing else to fix.

- Only change: `prettier --write` — full 4-space→2-space reindent + removed column-alignment padding (288 diff
  groups ≈ 144 lines). **Whitespace/quotes only** — every asset path and data value unchanged (node 0 + eslint 0
  confirm; prettier never edits string contents).

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\3. Services\subprocess.js` — dead child-kill code removed + lint — 2026-06-19

The Java-backend subprocess manager (spawns/monitors backend.jar; its Java-25 error messages are already correct).
node + no BOM going in; 6 ESLint warnings.

- **Removed dead child-process-kill code:** the `app-close` + `beforeunload` handlers each had 3
  `if (typeof scannerChild/itemTrackerChild/findCommandSpawn !== 'undefined' && X) X.kill()` guards. Those
  identifiers are module-locals in scanner.js (or removed entirely, for `itemTrackerChild`) — **never** globals
  reachable here (verified: no `globalThis`/`window` assignment anywhere), so the `typeof` guards were ALWAYS false
  → the kills never executed. Removed all 6 `if`s + their 6 `// eslint-disable-next-line no-undef` comments (the 6
  warnings) + the now-unused `/* global scannerChild, itemTrackerChild, findCommandSpawn */` line. Behavior-
  preserving (dead). Live cleanup remains intact: `treekill(child.pid)` kills the Java backend on both paths, and
  `Scanner.end()` on beforeunload.
- prettier-cleaned (4 lines — the BACKEND_PORT `console.error` wrap + `maxRamGb` parse).

node 0, eslint 0, prettier clean, no BOM.

**Latent gap FIXED (follow-up, per user "look into this"):** the removed dead code was a broken attempt to kill
the scanner child on close — `scannerChild` is module-local to scanner.js, unreachable from subprocess.js.
Investigated the full lifecycle: `scannerChild` is spawned **non-detached** (`childProcess.spawn`), and Electron
does NOT auto-reap non-detached children on Windows, so quitting **mid-scan** could leave `scanner.py` running.
`Scanner.end()` only sends a graceful `END\n` and errors ("No scan was started") when idle — wrong for close
cleanup. `findCommandSpawn` is never assigned (findcommand uses `spawnSync`) and `itemTrackerChild` is gone, so
only `scannerChild` needs cleanup. Fix:

- **scanner.js:** added `Scanner.kill()` — a quiet, idempotent force-terminate of `scannerChild` (no-op + no error
  when idle), since scanner.js owns the (module-local) child.
- **subprocess.js:** call `Scanner.kill()` from BOTH close paths — added to `app-close` (which previously did
  nothing for the scanner) and replaced beforeunload's idle-erroring `Scanner.end()` with it.

Both files node/eslint/prettier clean, no BOM. **Behavior change — test:** start a gear scan, quit the app
mid-scan, confirm no leftover `python.exe` (scanner.py) in Task Manager.

### `6. Shared\3. Services\stoveRta.js` — lint error fixed + format — 2026-06-19

Official Stove RTA analysis service (per-grade `getHeroAnalysis` aggregation across a grade range; disk-cached;
sibling of rtaStats.js). node + no BOM going in; ESLint had 1 error + 2 warnings:

- **`preserve-caught-error` (error) + unused `e`:** `getCurrentSeasonCode`'s JSON-parse catch rethrew
  `new Error('Stove season list was not JSON.')` without the cause — added `{ cause: e }` (resolves both).
- **Stale `/* eslint-disable no-console */` (warning):** removed (the lone `console.error` on an unrecognized
  getSeasonList response is legitimate error logging; `no-console` is off).
- **prettier:** applied `--write` (per the same call as rtaStats — 141 cosmetic groups expanding the dense
  `GRADE_CODES`/`SET_NAME`/`SKILL_LEVELS`/`hp`-bucket arrays + inline `if`-blocks); no logic change.

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\3. Services\setData.js` — prettier format (verified correct) — 2026-06-19

Shared single-source-of-truth set tables (`SET_CODE_TO_DISPLAY` / `SET_CODE_TO_GAME` / `FOUR_PIECE_CODES`;
imported by rtaStats + communityBuilds). **Verified correct + complete** — 24 `SET_CODE_TO_DISPLAY` entries match
the E7 set roster, the 13 `FOUR_PIECE_CODES` are the right 4-piece sets (incl. Weakening, per the comment),
`SET_CODE_TO_GAME` cleanly derived; comments accurate (the Fervor/Weakening drift rationale + scope note that
stoveRta uses a different code system). node + eslint clean, no BOM going in.

- Only change: `prettier --write` (19 cosmetic groups — expanded the compact `FOUR_PIECE_CODES` array to
  one-per-line + wrapped the `Object.fromEntries(...)` derived-map line). Data values unchanged.

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\3. Services\rtaStats.js` — real lint errors fixed + format — 2026-06-19

The RTA meta-stats scraper (epic7rtastats RSC scrape + Stove hero-code map; disk-cached; ported from the personal
Apps Script). node clean + no BOM going in, but ESLint surfaced **3 errors + 6 warnings** — real lint debt (this
file was likely never linted since the RTA integration landed). All fixed:

- **`preserve-caught-error` (error):** the "Failed to fetch RTA hero list" rethrow dropped the caught error —
  added `{ cause: e }` to chain the original cause.
- **`no-useless-assignment` (2 errors):** `setAggStats` and `companions` were each `= []`-initialized then
  unconditionally overwritten before any read (every code path assigns) — dropped the dead inits
  (`let setAggStats;` / `let companions;`).
- **Unused `catch (e)` → `catch {` (5 warnings):** the 5 sites that ignore the error (parseHeroArray, the
  filtered-list fallback, setsMap/setStats/setAgg JSON parses). Left the 4 catches that DO use `e` (the 3
  `_httpsGet` reject paths + the hero-list rethrow) untouched.
- **Stale `/* eslint-disable no-console */` (warning):** removed (zero console calls; `no-console` is off).
- **prettier:** applied `--write` per user — large cosmetic reformat (~107 line-groups) normalizing the file's
  dense style (compact `PRIORITY` object, inline `forEach` bodies, multi-statement lines); no logic change,
  570→583 lines.

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\3. Services\heroData.js` — debug-log gating + globals — 2026-06-19

The hero/artifact data service (disk load + ETag-conditional S3 fetch with Azure-CN fallback, skill processing,
base-stat calc). Already lint + prettier clean, sound logic, accurate comments, legitimate `console.warn`
error-path logging (every `catch (e)` uses `e`).

- Gated the 2 `[HeroData] Using local cache…` `console.log` diagnostics behind `_optDbg` (`window.__optDebug`),
  matching the codebase convention; kept all 7 `console.warn` (real load/fetch failures).
  replace_all-before-helper ordering per [[feedback_optdbg_replace_all_pitfall]].
- Added `Settings` to `/* global */` (used defensively via `typeof Settings !== 'undefined'` in `initialize`).

node 0, eslint 0, prettier clean, no BOM, `console.log` ×1 (helper body), 0 recursion. (Note: `getBaseStatsByStars(name, stars)`
signature here is correct; the stale 3-arg `getBaseStatsByStars(name, true, 6)` call is in gearAnalysisTab.js —
still pending that folder's sweep.)

### `6. Shared\3. Services\diskCache.js` — lint cleanup — 2026-06-19

Tiny best-effort JSON disk cache (shared by the RTA / community / Stove services; `readDiskCache`/`writeDiskCache`,
stored under the app cache dir). Reviewed clean — sound best-effort logic (silently degrades to a live fetch on any
fs/JSON error), accurate comments, both imports used.

- Removed a dead `/* eslint-disable no-console */` (no console calls + `no-console` is off).
- Converted both unused `catch (e)` → optional-catch `catch {` (ES2019). The write path's comment-only catch is
  intentionally empty (`no-empty` allows it via `allowEmptyCatch`).
- prettier-cleaned (wrapped the `mkdirSync(..., { recursive: true })` call).

node 0, eslint 0 (was 3 warnings), prettier clean, no BOM.

### `6. Shared\3. Services\damageCalc.js` — comment fix + dead-code cleanup — 2026-06-19

Skill damage-multiplier service (`DamageCalc.getMultipliers`, used by optimizerTab + fribbelsLibrary).

- **Fixed a wrong comment:** `getHitTypeMulti`'s "normal" hit returns `1` but was annotated `// 130%` (copy-paste
  from the crushing case just above) → corrected to `// 100%`.
- **Removed dead commented-out code:** the 3 debug `// console.warn(...)` lines in `findSkill`, and the 3
  `// var sXMultis = calculateMultis(...)` lines (old approach — `calculateMultis` doesn't exist here).
- prettier-cleaned (wrapped the `getHeroExtraInfo(...)` call).

Kept the damage-formula reference comments (file top) + the Java `// private Float[]…` field block as porting
documentation. node 0, eslint 0, prettier clean, no BOM.

**Perf/readability refactor (done, per user):** `getMultipliers` previously called `findSkill` from ~24 result-field
callbacks (each re-looked-up all 3 skills ≈ 70+ calls per run). Now resolves the 3 skill options once
(`const skills = skillNames.map((x) => findSkill(x, hero, heroData))`) and reads every field off the cached
results — behavior-identical (`findSkill` is pure for fixed inputs), one call site. `hitMulti` still keys on the
skill _name_ (it reads `hero.skillOptions`, not the resolved option). node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\3. Services\communityBuilds.js` — lint cleanup — 2026-06-19

The Build Planner's community-builds service (usage % + median speed for the selected Target Sets; per-hero disk
cache, 24h TTL, bounded to 60 heroes). Reviewed clean — sound matching logic (4-piece AND / 2-piece OR / Broken),
accurate + extensive comments, modern ES, live (dialog.js `getBuilds` + `analyzeForSets`), imports resolve
(diskCache, setData).

- **Removed a dead `/* eslint-disable no-console */`** — the file has ZERO console calls and `no-console` is off
  anyway (doubly pointless; ESLint flagged it).
- prettier-cleaned (wrapped several >80-char lines — the cache-hit guard, fetch options, the
  `_completedSets`/for-loop conditions, `usagePct`). Formatting only.

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\3. Services\artifact.js` — extracted magic numbers — 2026-06-19

Readability refactor, behavior-identical. The artifact stat-scaling fn used bare `13` (max-level stat multiplier)
and `30` (max artifact level), with `(level / 30)` repeated 3×.

- Extracted module constants `MAX_ARTIFACT_LEVEL = 30` and `MAX_STAT_MULTIPLIER = 13` (with an explanatory
  comment), and DRY'd the repeated `level / 30` into a single `levelRatio`. Same math, same outputs.

node 0, eslint 0, prettier clean, no BOM. Live service (`Artifact.getStats` used in optimizerTab ×2 / heroesTab /
dialog ×2). Otherwise the file was already clean + correct (linear base→13× interpolation over lv0–30, accurate
tenths-rounding header comment, missing-artifact guard).

### `6. Shared\3. Services\api.js` — review + lint/debug cleanup — 2026-06-19

The backend API service (all Java-backend paths via axios). Reviewed clean — accurate comments, legitimate
error-path `console.error` logging, the verbose per-call log already gated behind `globalThis.API_DEBUG`.

- **Removed the stale `/* eslint-disable no-console */`** — `no-console` is OFF in the flat config, so the
  directive was unused (ESLint flagged it).
- **Gated the one unconditional noisy log:** `getResultRows`'s "(normal at start)" `console.log` fired on every
  poll while `maximum=0` at optimization start; now behind `globalThis.API_DEBUG` (the file's existing debug
  gate). The `_invalidResultRowsCount` counter still increments; only the flood log is silenced. Its sibling
  `console.error` (INVALID _after_ optimization done) stays unconditional — that's a real error.
- **Modernized** `getEndpoint`: `'http://localhost:' + (globalThis.backendPort || 8130)` → template literal.
- prettier-cleaned (wrapped one >80-char line — the API_DEBUG call).

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\2. Models\stat.js` — positional ctor → params-object (+ 3 call sites) — 2026-06-19

Modernized the `Stat` model's 7-arg positional constructor to the params-object style, matching Item and
eliminating arg-misorder risk. Per user request.

- **stat.js:** `constructor(type, value, rolls, modified, pinMod, pinModOff, allowedTargetStats)` →
  `constructor(params) { this.type = params.type; … }` — same field set, same names.
- **3 call sites updated** to pass one object (field mapping verified against the old positional order):
  - itemSerializer.js `buildStat` — all 7 fields (type/value/rolls/modified/pinMod/pinModOff/allowedTargetStats).
  - scanner.js `convertMainStat` — `new Stat({ type: mainType, value: fixedMainValue })`.
  - scanner.js `convertSubStats` — `new Stat({ type: key, value, rolls: acc.rolls, modified: acc.modified })`.
    Partial construction still works (omitted fields → `undefined`, same as the old trailing-undefined behavior).
- Also prettier-cleaned scanner.js (pre-existing dirt, formatting only: de-aligned the `setsByIngameSet` object's
  column-aligned values + rewrapped two `_optDbg` debug calls — no logic change).

Verified: stat.js + itemSerializer.js + scanner.js node 0, eslint 0, prettier clean, no BOM; 0 remaining
positional `new Stat(` calls. **Behavior-touching** (Stat is constructed during save-load deserialization and gear
import/scan) — relaunch and confirm gear stats render correctly after loading a save AND after a scan/import.

### `6. Shared\2. Models\optimizationRequest.js` — documented the empty model — 2026-06-19

Flagged during the 2. Models pass as a suspicious empty `class OptimizationRequest {}`. Investigated: it's USED and
intentional (NOT a dead stub like logger.js) — `OptimizerTab.getOptimizationRequestParams()` does
`new OptimizationRequest()` then populates it dynamically with dozens of `input*` fields (filters, stat min/max
limits, set/main filters, target priorities), and the populated object is serialized + POSTed to the Java backend
via `Api.submitOptimizationRequest`.

- Added a JSDoc comment explaining the property-bag pattern so the empty body no longer reads as a mistake/stub.
  No code or behavior change.

node 0, eslint 0, prettier clean, no BOM.

### `6. Shared\2. Models\item.js` — modernized to ES6 class — 2026-06-19

The `Item` model — reviewed clean + correct: 10 fields (gear/rank/set/level/enhance/main/substats/name/heroName/
otherworldly) that exactly match its single instantiation site (itemSerializer.js:40, which builds it from one
params object; `id` is set separately afterward). The earlier "itemSerializer Item ctor" fix lives on the
serializer side and is already done.

- **Modernized** the lone ES5 `function Item(params) { this.x = params.x; ... }` constructor to an ES6
  `class Item { constructor(params) {...} }`, matching its sibling models (stat.js + optimizationRequest.js are
  already classes). Zero behavioral risk — `Item` is only ever created via `new Item({...})` (one call site), so
  the class "no call without new" restriction can't bite.

node 0, eslint 0, prettier clean, no BOM. (Heads-up for the 2. Models sweep: optimizationRequest.js is an _empty_
`class OptimizationRequest {}` — worth a look when that file comes up.)

### `6. Shared\1. Core\utils.js` — review + dead `customFilter` removal — 2026-06-19

Small shared helper module (`Utils`: sortByAttribute, stringDistance, round10ths, round100ths, isFlat — all
live). node/eslint/prettier clean + no BOM going in. Per user (option 1).

- **Removed dead `customFilter`** — a fuzzy-match dropdown filter with ZERO live callers: all 5 call sites were
  commented-out `// customFilter: Utils.customFilter,` options in multipleSelect configs (dialog.js ×2,
  selectors.js ×3). Deleted the method from utils.js AND the 5 commented breadcrumbs. It also carried a
  suspicious `$('input').prop('checked')` (selects ALL page inputs, reads the first — likely why it was disabled)
  and 2 stray scratch comments (`//`, `// briar w`), all gone with it.
- Removed the now-unused `/* global $ */` from utils.js (`$` was used only by customFilter).
- **Kept `stringDistance`** + the `string-similarity@4.0.4` dependency — `stringDistance` is LIVE (5 calls in
  reforge.js for fuzzy hero/gear name matching). Flag for later: `string-similarity` is a deprecated/unmaintained
  npm package; a swap would be behavior-sensitive (different similarity scores) so left for a deliberate
  migration, not this sweep.

Verified: utils.js + dialog.js + selectors.js node 0, eslint 0 errors, 0 remaining `customFilter` refs; utils.js
prettier clean, no BOM. Aside: dialog.js carries ~19 PRE-EXISTING lint warnings (stale disable directives, unused
vars, dead `...OLDWITHDAMAGECALC`/`getEeHtml`/`getModTargetsHtml` builders) — noted for its own future sweep,
untouched here.

### `6. Shared\1. Core\logger.js` — dead module removed — 2026-06-19

Removed the no-op `Logger` stub (`{ initialize: () => {} }`) — confirmed dead: nothing ever logged through it
(no `Logger.log/info/...` calls anywhere), its only consumer was inputHandler.js, and there's no app.html /
Gear-Analysis reference. Per user (option 1). Renderer source → picked up on relaunch, no build.

- **Deleted** `6. Shared/1. Core/logger.js`.
- **inputHandler.js:** removed the `import Logger from './logger';`, the `globalThis.Logger = Logger;`
  registration, and the no-op `Logger.initialize();` call in the DOMContentLoaded handler.

Verified: inputHandler.js node 0, eslint 0, prettier clean, no BOM, 0 remaining `Logger` references. (The
`isJavaLoggerNoise` variable in subprocess.js is unrelated — it filters Java stderr noise, not this module.)

### `6. Shared\1. Core\inputHandler.js` — single-file review — 2026-06-19

The renderer's global registry + DOMContentLoaded app-init (it's the webpack bundle root, imported by init.js).
Reviewed in full; near-clean going in — node/eslint/prettier clean, all 30+ top imports used (each maps to a
`globalThis.X` registration), the `/* global */` list matches the bare-global references, the init-order comments
(ArchetypeStore→Settings→HeroData→tabs) are accurate, and the only console use is the intentional `console.error`
override (surfaces errors via Notifier, ignores the benign port-8130 first-launch message).

- **Removed a duplicate registration:** `globalThis.Files = Files;` was assigned twice (line 67 and again
  ~line 165) — dropped the second.
- **Stripped a UTF-8 BOM.**

No correctness issues. The require-vs-import style mix is deliberate (inline `require().default` for modules not
imported at the top; preserves body-order execution rather than ESM import-hoisting for the load-order-sensitive
registry). Verified node 0, eslint 0, prettier clean, no BOM, `globalThis.Files` ×1.

### DevTools window title — main.dev.js — 2026-06-19

Dev-only cosmetic. The detached DevTools window was titled `Developer Tools - file:///…/app.html` — Chromium's
default DevTools-window title is the inspected page's URL (it ignores the page `<title>`, which already exists),
and the long spaced project path made it an eyesore.

- `electron-debug` (which auto-opened an _untitled_ DevTools window) is now called with `{ showDevTools: false }` —
  keeps its F12/reload keyboard shortcuts but stops the auto-open.
- `createWindow`'s `did-finish-load` now opens DevTools itself (dev/`DEBUG_PROD` only, guarded by
  `!isDevToolsOpened()` so a page reload won't re-open it) via Electron 42's
  `openDevTools({ mode: 'undocked', title: 'Developer Tools' })`. The `title` option (undocked/detach only,
  added in recent Electron) overrides the default URL-based title.

Net: DevTools still auto-opens in dev, now titled "Developer Tools", still dockable, shortcuts intact. node +
ESLint + prettier clean. Main-process source → picked up on relaunch (no build). Needs a relaunch to confirm the
title renders as expected.

### Renderer entry consolidation — init.js + index.tsx merge — 2026-06-19

Frontend structure / webpack entry cleanup. The renderer had TWO single-line side-effect entry modules in the
webpack `entry` arrays: `5. TS/2. TSX/index.tsx` (`import '…/app.global.css'` — a stripped-down leftover of the
removed React root) and `6. Shared/1. Core/init.js` (`import './inputHandler'`). Consolidated into one bootstrap.

- **init.js** now imports both, CSS first (preserving the original entry order):
  `import '../../../2. CSS/app.global.css'; import './inputHandler';` + a one-line comment.
- **webpack.config.renderer.dev.js** entry: dropped the `index.tsx` line, keeps `init.js` (+ core-js/regenerator).
- **webpack.config.renderer.prod.js** entry: repointed `index.tsx` → `init.js`. Also fixes a latent issue — after
  the React removal the prod entry was `index.tsx` ONLY (CSS, no app logic), so `renderer.prod.js` would have
  bundled CSS with no inputHandler. (Prod build is vestigial/unused per [[reference-frontend-build]], but the
  config is now correct + consistent with dev.)
- **Deleted** `5. TS/2. TSX/index.tsx` + the now-empty `2. TSX` folder. Kept `5. TS/1. TS/*.d.ts` (TypeScript
  declarations used by `tsc`).

Verified: node --check + ESLint + prettier clean on init.js; node --check clean on both webpack configs; CSS
import path resolves (`2. CSS/app.global.css` exists); no remaining `index.tsx`/`2. TSX` refs in
configs/package.json/tsconfig; no BOM. Renderer bundle regenerates on the next `start-dev.bat` relaunch (no manual
frontend build — see [[reference-frontend-build]]). Backend JAR rebuilt (`build_backend.ps1` → BUILD SUCCESS, 80
files, backend.jar deployed) at the user's request, though this was a frontend-only change so the JAR is
functionally unchanged.

### `6. Shared\1. Core\files.js` — single-file review — 2026-06-19

Core path/IO helper for the renderer (registered global `Files`). ESLint-clean + no BOM going in; no rebuild
(renderer source).

- **Removed a no-op:** `Files.path()`'s Mac branch did `filePath.replaceAll('/', '/')` — a pointless
  self-replacement (returns the string unchanged). Simplified to
  `Files.isMac() ? filePath : filePath.replaceAll('/', '\\')` — behavior-identical (app code uses '/' internally;
  only Windows needs '\') — and added a one-line comment explaining the split.
- **Prettier:** the file wasn't prettier-clean (an unwrapped long `path.join(...)` in `getScannerPyPath` + 2 long
  `…Subpath` string consts); ran `prettier --write` → now passes `--check`. Pure formatting, no logic change.

No correctness bugs in the path-resolution logic — the packaged (`app.asar` → `getAppPath`/`exe` dir) vs dev
(`__dirname` 3 levels up = project root) branches are internally consistent, and all the data/jar/locales/cache/
scanner-py paths derive from `getRootPath()`. Verified node 0, eslint 0, prettier 0, no BOM.

### Tooling — `.eslintignore` → `.prettierignore` migration — 2026-06-19

Repo-wide ESLint deprecation cleanup (no rebuild; dev tooling only). ESLint 10 warned
`The ".eslintignore" file is no longer supported` on every run. The flat config (`eslint.config.mjs`) had
ALREADY migrated its own ignores to `globalIgnores([...])` — the leftover `.eslintignore` lingered only because
**Prettier + Stylelint** still referenced it via `--ignore-path .eslintignore` (7 spots: `lint-styles`,
`postlint-fix`, `postlint-styles-fix`, + 4 lint-staged hooks). So it couldn't simply be deleted.

- Created **`.prettierignore`** with the shared ignore patterns (faithful copy of `.eslintignore` minus dead
  jscoverage/grunt/node-waf boilerplate); header notes ESLint does NOT use it.
- Repointed all 7 `--ignore-path .eslintignore` → `--ignore-path .prettierignore` in package.json (stylelint +
  prettier scripts and the lint-staged hooks).
- Added `**/*.prod.js` to the ESLint `globalIgnores` (parity with the existing `**/renderer.dev.js`; covers the
  generated `main.prod.js`/`renderer.prod.js` bundles — absent in the dev-from-source tree, future-proofs a prod
  build) + clarified the config comment.
- **Deleted `.eslintignore`.**

Verified: `npx eslint` now runs with NO deprecation warning (exit 0); `npx stylelint --ignore-path .prettierignore`
and prettier both resolve the new file; package.json valid JSON with 0 remaining `.eslintignore` refs. (Aside: the
lint-staged config-dotfile glob still lists a dead `.eslintrc` name — harmless, matches nothing under flat config;
left as-is.)

### 5. Archetype Tab folder — 4-file review + cross-file pass — 2026-06-19

Frontend `4. JS\5. Archetype Tab\` (4 files); no rebuild (renderer source). The user-built archetype system
(gear-scoring presets): archetypeScorer.js (296, pure DOM-free scoring fns), archetypeStore.js (201, file-backed
singleton → `Documents/FribbelsOptimizerSaves/e7-archetypes.json`), archetypeTab.js (1047, editor UI for tab10),
defaultArchetypes.js (1206, 32 built-in archetypes + a group-assignment block). All wired via inputHandler
(registered as globals; `loadArchetypes()` + `ArchetypeTab.initialize()` at startup) and consumed by itemsGrid,
gearRating (Enhancing Tab), and dialog.js's mod auto-config. All 4 parsed clean + no BOM going in.

- **Debug logging gated (store + tab):** added the `_optDbg` (`window.__optDebug`) helper to archetypeStore.js +
  archetypeTab.js and routed their ~6 and ~17 `[ArchetypeStore]` / `[ArchetypeTab]` debug `console.log`s through
  it (kept every `console.error`/`console.warn`). Did the `replace_all console.log(`→`_optDbg(` BEFORE adding each
  helper (recursion pitfall — [[feedback_optdbg_replace_all_pitfall]]); verified 0 recursion and exactly one
  surviving `console.log` per file (the helper body itself).
- **Lint:** removed 4 stale `eslint-disable` directives — the unused `@typescript-eslint/no-var-requires` +
  `no-console` pairs at archetypeStore.js:14-15 and archetypeTab.js:2-3 (both rules off/satisfied). ESLint now
  0 errors / 0 warnings on all 4 (was 4 warnings).
- **Dead export removed:** defaultArchetypes.js exported both `export const DEFAULT_ARCHETYPES` (what every
  consumer imports — store + gearRating) and a never-imported `export default DEFAULT_ARCHETYPES`; dropped the
  default.
- **Comment accuracy (3 fixes):** (a) archetypeStore.js header claimed the `archetypesChanged` event refreshes
  "the items grid **and enhancing tab**" — only itemsGrid.js listens (the Enhancing Tab's gearRating reads the
  live store on-demand, no event listener), so reworded to match. (b) archetypeTab.js had a misplaced
  "Row rendering" section banner sitting above the per-slot-overrides panel — ~140 lines before the real
  `renderRow` — moved it to `renderRow`. (c) the stat-weights editor comment said "Setting to 1.0 removes the
  key", but the per-stat handler only removes on blank/invalid input and the neutral is the "Any" value (not a
  hardcoded 1.0); corrected to describe actual behavior. No behavior change — scoring is identical whether a stat
  key equals the neutral or is absent.

Cross-file pass: contracts consistent. archetypeScorer's two cross-folder imports resolve
(`…/1. Optimizer/…/rollDivisors.js`, `…/3. Gear/flatStatCalibration.js`); store imports `{ DEFAULT_ARCHETYPES }`;
tab references `ArchetypeStore` as a call-time global (registered before `initialize()` runs). KNOWN_SETS (24) /
KNOWN_SUBSTATS (11) in the tab align with the scorer's stat handling and the 24-set roster. No correctness bugs
found — archetypeScorer.js and defaultArchetypes.js needed no code changes.

### 4. Importer Tab folder — 4-file review + cross-file pass — 2026-06-19

Frontend `4. JS\4. Importer Tab\` (4 files); no rebuild (renderer source). Files: scanner.js (472, scan-import
parser), importerTab.js (6-line no-op stub), importer.js (424, the Importer-tab file/scan/merge controller),
saves.js (338, save/load controller). All 4 already lint-clean + no BOM going in — work was correctness review,
comment/dead-code cleanup, debug-log gating, and one stale user-facing string.

- **scanner.js — duplicate constant removed (the exact drift `constants.js` warns about):** deleted the local
  `statByIngameStat` object literal — it was an identical copy of `Constants.ingameStatToStatType`. Replaced both
  uses with `Constants.ingameStatToStatType[…]` (call-time global access; scans run well after startup, so the
  global is populated) and added `Constants` to `/* global */`. Also removed a dead commented-out "companion"
  block in `initialize` and the no-op `startItemTracker: () => {}` stub (its only reference was inside that
  commented block — zero live callers). Gated 7 debug `console.log`s through the `_optDbg` (`window.__optDebug`)
  helper (kept `console.error`/`console.warn`); did the `replace_all console.log(`→`_optDbg(` BEFORE adding the
  helper per [[feedback_optdbg_replace_all_pitfall]]. Left `globalThis.finishedReading` (deliberate manual hook,
  harmless).
- **saves.js — latent crash fixed:** the `saveDataSubmit` click handler did `data.heroes.length` on the return of
  `Saves.saveData()`, but `saveData` returns `undefined` on write failure (after showing its own `Dialog.error`) —
  so a failed save threw a TypeError instead of stopping cleanly. Added `if (!data) return;`. Also added the
  missing `ItemsTab` to the `/* global */` directive (used at `ItemsTab.redraw()`; not lint-flagged because
  `no-undef` is off, but the dependency comment was inaccurate).
- **importer.js — stale user-facing string modernized (×4):** the gear-parse error told users to install "64-bit
  version of Java 8" — wrong on two counts (the app now bundles Java 25, and a `JSON.parse` failure on the gear
  file isn't a Java issue). Reworded to _"Error occurred while parsing gear. The file may be corrupted or
  incomplete. Try re-exporting or re-scanning your gear."_ It's a translated i18next key, so per the user's choice
  ("Modernize EN, log the rest") the key was also updated in `locales/en` + `locales/en-US` translation.json. The
  6 non-English locales (fr, ja, ko, ru, zh, zh-TW) still hold the now-orphaned old "Java 8" key and will fall
  back to the new English for this one string until re-translated — **logged as a known item** (see New Bugs.md).
- importerTab.js: confirmed intentional no-op stub (`{ initialize: () => {} }`) — no changes.

Cross-file pass: contracts consistent. importer.js (`globalThis.Importer`) drives the tab and calls
`Scanner.start/end` (scanner.js) + `Saves.autoSave` (saves.js); both resolve. All three of importer.js / saves.js
(and scanner.js's converter path) funnel imported gear through `ItemAugmenter.augment(items)` consistently before
`Api.merge/add/setItems`. importer.js + saves.js share the same `@electron/remote` dialog/currentWindow pattern
and the identical antivirus/OneDrive save-failure `Dialog.error` copy. `node --check` + ESLint clean on all 4; EN

- en-US translation.json re-validated as parseable, new key present, old key gone; no BOM anywhere.

### 3. Hero Tab folder — 2-file review + cross-file pass — 2026-06-19

Frontend `4. JS\3. Hero Tab\` (2 files); no rebuild (renderer source). Files: heroesTab.js (629, controller),
heroesGrid.js (1181→1132, the roster + builds AG-Grids). No correctness bugs found — mostly lint/dead-code/BOM
cleanup + debug-log gating to bring both to the established bar.

- **heroesGrid.js — dead code removed:** `navigateToNextCell` (~49-line function) was unused — the grids use
  `GridRenderer.arrowKeyNavigator` instead; it was kept alive only by a `// eslint-disable-next-line
no-unused-vars`. Deleted it + its commented-out `// navigateToNextCell: …bind(this)` option ref. That made the
  `KEY_DOWN`/`KEY_UP`/`KEY_LEFT`/`KEY_RIGHT` + `optimizerGrid` globals unused (only it referenced them), so they
  were dropped from the `/* global */` directive too.
- **Debug logging gated (both files):** added the `_optDbg` (`window.__optDebug`) helper and routed ~28
  `console.log` debug calls in heroesTab.js and ~13 in heroesGrid.js (plus a debug `console.warn('modding', …)`)
  through it. Kept all real `console.error` catch-path logging. (Did the `replace_all` of `console.log(`→`_optDbg(`
  BEFORE adding each helper so the helper's own `console.log` couldn't be corrupted — the itemsTab recursion
  lesson, see [[feedback_optdbg_replace_all_pitfall]].)
- **Lint/format:** removed stale `eslint-disable` directives — 2 block disables (heroesTab `no-console` +
  `@typescript-eslint/no-use-before-define`), 1 block disable + 3 `no-use-before-define` next-line disables
  (heroesGrid); removed unused `Grid` from heroesGrid `/* global */`; fixed an unused `catch (e)` →
  optional-catch `catch {`; removed a broken `// valueFormatter: numberFormatter` comment (the symbol doesn't
  exist — same dead ref cleared from the other grids) and a stray `// })`. **Stripped BOM on heroesGrid.js**
  (heroesTab had none). `node --check` + ESLint clean on both.
- **Consistency (G4):** converted both `Math.max(...arr)`/`Math.min(...arr)` spreads in heroesGrid's aggregate
  functions (`updateCurrentAggregate`, `updateHeroesAggregate` — the latter runs over the FULL roster) to
  `reduce`, matching the documented call-stack-overflow fix in optimizerGrid/fribbelsGrid.

Cross-file pass: contracts consistent. inputHandler registers `globalThis.HeroesTab` (`.default`) +
`globalThis.HeroesGrid` (module namespace — heroesGrid uses named exports, no default). heroesGrid's 13 named
exports cover every `HeroesGrid.*` call in heroesTab; heroesTab's `getUseReforgedStats`/`isExternalFilterPresent`/
`doesExternalFilterPass`/`redraw`/`refreshSearchDatalist` cover every call from heroesGrid. uuid imported via the
canonical `import { v4 as uuidv4 }`; heroesGrid `renderSets` uses the canonical `Constants.piecesBySetIndex` /
`setsByIndex` (24-set data verified aligned in the 3. Gear sweep). Kept the dormant `// suppressNavigable` /
commented optional-column markers (consistent with the other grids).

### 1. HTML folder — app.html review — 2026-06-19

Frontend `1. HTML\app.html` (7565 lines, ~302 KB; the folder's other files are binary PNG assets). Reviewed the
single-page renderer HTML — **no changes needed, it's clean and well-maintained.**

- **Resource links sound:** `<head>` links current libs (jQuery via require, i18next + 4 backends, rangeslider-js,
  fontawesome, **multiple-select** — chosen is fully gone, pretty-checkbox, ag-grid ×4 themes, animate.css, tippy)
  - the local `2. CSS` files; darktheme.css is `disabled` and toggled at runtime. No `chosen`/`mainStatFixer` or
    other stale references.
- **No duplicate element IDs:** 798 `id=` attributes, all unique (an initial scan flagged 24 "dupes" but they were
  `data-id="atk"` etc. on the priority-step buttons — data attributes, legitimately repeated — not element IDs).
- **Script loading verified:** head libs, then at end-of-body the Gear-Analysis globals
  (`constants/epicSevenGearConstant.js`, `constants/archetypeRules.js`, `gearScorer.js`, `gearAnalysisTab.js`) then
  `require('../renderer.dev.js')`. All 4 Gear-Analysis files exist on disk (script refs resolve).
- **Comments:** 37 HTML comments, all legitimate descriptive/structural markers (`<!-- Tab N -->`, section labels,
  "populated by JS", one "legacy — kept for Escape/close hook") — no commented-out dead markup.
- **No BOM.** Good a11y baseline (skip-link, `sr-only` h1, aria-labels). No HTML linter is configured in the
  project (lint-staged routes `.html` through Prettier only), so no lint pass applies.

**Architecture note (for the `7. Gear Analysis Tab` sweep):** that tab's JS is loaded as plain `<script>` globals
here (NOT bundled via webpack/inputHandler), which is why it uses script-tag globals like `ARCHETYPE_RULES` /
`OFFICIAL_ARCHETYPE_RULES` rather than ES imports.

### 2. CSS folder — style.css review + folder completion — 2026-06-19

Frontend `2. CSS\` (5 files). The other 4 (app.global.css, awn.css, darktheme.css, rangeslider.css) were
reviewed on 2026-06-17 (chosen.css deleted then); this pass covered the last remaining file, **style.css**
(4133 lines, ~80 KB), and re-verified the folder holistically. No code changes — style.css is clean.

- **style.css reviewed, no changes.** It's the app's own main stylesheet (custom, actively maintained — header
  documents a removed remote Google-Fonts `@import`; fonts are self-hosted via @fontsource), linked directly in
  app.html. Parses valid (rules-free stylelint = 0 syntax errors; it's the live stylesheet). No BOM. Comments are
  all accurate descriptive section headers + dark-mode reminders ("NOTE: add … dark overrides in darktheme.css").
  Only 2 trivial comment artifacts, both left as-is: a Stack-Overflow source-link (L2620) and one dormant
  `/*color: #00adff; blue*/` alternative-value marker (L3584). No dead/commented-out rule blocks, no TODO/FIXME.
- **app.global.css confirmed live (not orphaned):** loaded via the webpack `import './app.global.css'` path
  (present in renderer.dev.js), not the app.html `<link>` list — unlike the deleted chosen.css.
- **No BOM** on any of the 5 CSS files.

**stylelint config FIXED — 2026-06-19** (config/deps change, separate from 2.CSS content): the project's stylelint
config was broken — it extended the deprecated `stylelint-config-prettier`, which nulls stylistic rules that
stylelint 16/17 removed, so `npx stylelint` aborted with 1100+ "Unknown rule" errors before linting anything.
Fix applied to `1. App/package.json`: removed `stylelint-config-prettier` from the `stylelint.extends` array AND
from devDependencies, and dropped the removed `--syntax scss` flag from both the `lint-styles` script and the
`lint-staged` `*.{css,scss}` hook. Ran `yarn install --mode=skip-build` (pruned the dep + updated yarn.lock;
the YN0060/YN0086 @babel/core peer warnings are the known non-blocking ones). Verified: `npx stylelint` now runs
(0 "Unknown rule"; reports real violations). No app rebuild needed — stylelint is dev-only tooling, not in the
renderer/backend build.

**CSS `--fix` cleanup applied — 2026-06-19 (user chose: all 5 files):** ran `stylelint --fix` on all 5 CSS files
(~575 auto-fixable violations resolved in style.css; cosmetic only — url quotes, empty-line-before-comment, hex
shortening). Verified no BOM introduced and awn.css's customized colors preserved (2d5e15 / 0d4d6e / 7a4000 /
595959 / a92019 all intact — `--fix` never changes color values). Also manually fixed what `--fix` couldn't:

- **BUG (fixed): invalid `background` on the dark-mode toggle** (style.css `input:checked + .darkSlider::before`) —
  its night-state `url(../3. ASSETS/1. PNG/1. App/3. Misc/night2.png)` was UNQUOTED with spaces in the path →
  invalid CSS, so the night image (which DOES exist on disk) wasn't rendering. Quoted the url. Also collapsed an
  accidental TRIPLICATE `transform: translateX(22px)` in the same rule.
- Collapsed 5 more accidental identical duplicate declarations (`transition` ×4 in style.css, ×1 in rangeslider.css).

**stylelint-0 ACHIEVED — 2026-06-19 (user: "fix it all up"):** tuned the package.json `stylelint` config to the
codebase's conventions and modernized the deprecated declarations, bringing all 5 CSS files to **0 stylelint
problems** (`npx stylelint` over all 5 = exit 0):

- Config `rules`: `selector-class-pattern: null` + `selector-id-pattern: null` — the app uses **camelCase**
  selectors by design, so config-standard's kebab-case demand is wrong here; nulling them clears 497 violations
  WITHOUT renaming anything. `no-descending-specificity: null` — noisy advisory; "fixing" it means reordering rules
  (cascade-regression risk), so it's disabled (common practice).
- Modernized the 6 deprecated-but-working declarations (real fixes, not rule-suppression): `word-break: break-word`
  → `overflow-wrap: break-word` (style.css ×2, awn.css ×2) and `clip: rect(0 0 0 0)` → `clip-path: inset(50%)`
  (style.css `.switch-label` + `.sr-only` — equivalent modern visually-hidden). Behaviour-equivalent in Electron/Chromium.
  No BOM; awn.css customized colors still intact. The `2. CSS` folder is now both content-reviewed AND stylelint-clean.

### 2. Fribbels Hero Library folder — 3-file review + cross-file pass — 2026-06-19

Frontend `4. JS\1. Optimizer & Multi-Hero Optimizer Tab\1. Optimizer\2. Fribbels Hero Library\` (3 files); no
rebuild (renderer source). Files: fribbelsPriorityFilter.js (community-build scoring), fribbelsGrid.js (470,
library AG-Grid), fribbelsLibrary.js (969, panel controller — fetches community builds from the Fribbels AWS
endpoint). Modern, well-commented; no bugs found.

- **DEAD CLUSTER DELETED: fribbelsPriorityFilter.js (~189 lines).** `MAX_MAIN_STATS` (table) + the entire
  "Equalized max rolls" section (`computeEqualizedMaxRolls`) + `computeGearStats` — all exported but **never
  consumed anywhere** in the codebase (confirmed by codebase-wide grep). A self-contained chain:
  `MAX_MAIN_STATS` used only by `computeEqualizedMaxRolls`, used only by `computeGearStats`, used by nothing —
  a cut/never-wired "gear stats" reference-display feature. **User approved deletion.** Removed the two sections,
  `computeGearStats`, and their 3 entries in the default export object; all within one file, no cross-file edits.
  Everything else (GEAR_CONSTANTS, computeSetBonuses, computeBsStats, bsScore, calculateBuildScore,
  computePrioritiesFromRow, computeSkillValue, computeRowStats, computeMedian/StatSummary/P50Row) is live and
  untouched. (Note: the dead `computeEqualizedMaxRolls` also carried an atk/def/hp-vs-spd `/6` normalization
  asymmetry — moot now that it's removed.)
- **Consistency fix: fribbelsGrid.js `aggregateCurrentHeroStats`** used `Math.max(...vals)`/`Math.min(...vals)`
  spread; its near-identical sibling `optimizerGrid.aggregateCurrentHeroStats` deliberately uses `reduce`
  (the documented G4 call-stack-overflow fix). Aligned this copy to the reduce pattern + added a comment citing G4.
- **Verified clean, no changes:** fribbelsLibrary.js (DI wiring, set-key maps, fetch/process/filter/summary/
  priority paths — comments accurate; `globalThis.FribbelsLibrary` self-registered for OptimizerGrid's live
  calc-column refresh). All 3 files `node --check` + ESLint clean; no BOMs.

Cross-file pass: contracts consistent. fribbelsPriorityFilter imports `ROLL_DIVISORS` (rollDivisors.js) and is
consumed by fribbelsLibrary (computeRowStats/computeBsStats/bsScore/calculateBuildScore/computeStatSummary/
computePrioritiesFromRow/computeMedian). fribbelsGrid exports `FribbelsGrid` + `rowKey` → consumed by
fribbelsLibrary; fribbelsGrid calls `globalThis.OptimizerGrid.decorateCalcFields/getLoadedHeroCrp`.
`FribbelsLibrary` is init'd by optimizerTab.initialize (passing recalculateFilters/updatePriorityWeightBar/
getCurrentHero) and its full public API (restorePresetRow/getSelectedRow/resetForHeroChange/refreshCalcColumns/
initGrid/getLoadedHeroName/loadData) is consumed across optimizerTab + optimizerGrid; `globalThis.FribbelsLibrary`
self-registered. **Observation (not a bug):** the Fribbels set-key→name map (`FRIBBELS_SET_KEY_TO_GAME_NAME`) is a
4th copy of the `set_X → XSet` mapping (alongside itemAugmenter `SET_KEY_TO_NAME`, scanner `setsByIngameSet`,
enums `setEnum`) — each serves a distinct external format and they're mutually consistent; centralizing is optional.

### 1. Optimizer folder — 4-file review + cross-file pass — 2026-06-19

Frontend `4. JS\1. Optimizer & Multi-Hero Optimizer Tab\1. Optimizer\1. Optimizer\` (4 files, ~8,400 lines);
no rebuild (renderer source). Files: rollDivisors.js (set metadata + JS fast-reject), priorityFilter.js (1830,
scoring/ranking engine), optimizerGrid.js (924, results AG-Grid), optimizerTab.js (5547, main controller).
This folder is the optimizer core and was clearly maintained carefully — modern, lint-clean, with extensive and
accurate "why" comments (G1–G8 / #16–#19 fix annotations). No bugs found; the changes are dead-code + comment
hygiene only.

- **Dead code removed:** priorityFilter.js `_NO_FREE_FORMATS` (`new Set([1,5])`) — defined, never referenced; an
  unwired optimization stub. ESLint didn't flag it because the `_` prefix matches the config's
  `varsIgnorePattern: '^_'`, so it was invisible dead code. Removed (kept the used `_OTHER_SET_GROUP`).
- **Dead comment removed:** optimizerGrid.js `// valueFormatter: numberFormatter` — `numberFormatter` doesn't
  exist anywhere (same broken commented ref removed earlier from itemsGrid). Kept the valid `// suppressNavigable`
  / `// dac` markers (toggleable option / real disabled column).
- **Comment fixes (optimizerTab.js):** completed a comment truncated mid-sentence above
  `applySetRequirementPreFilter` ("…given the" → "…given the active set format and required sets — shrinks the
  permutation space before the backend search."); added the missing `Constants` global to the `/* global */`
  directive (used at lines 123 + 5108/5115 but undeclared — harmless under `no-undef: off`, but the directive
  should be complete).
- **Verified clean, no changes:** rollDivisors.js (conservative fast-reject that intentionally over-estimates
  ceilings so it never wrongly rejects gear; `SETS_BY_INDEX` 24-set order matches enums.js + the Java enum;
  `SET_PIECES_BY_INDEX` matches constants.js `piecesBySetIndex`). priorityFilter.js (cache-hash self-invalidation,
  9-roll budget normalization, mod-variant relevance pruning, `[bscr]` verbose breakdown — all accurate). The
  `_optDbg` helper in optimizerTab.js correctly calls `console.log` (NOT recursive — unlike the itemsTab bug);
  confirmed via the codebase-wide scan during the Gear Tab pass.

Cross-file pass: all contracts consistent. rollDivisors exports all consumed (`ROLL_DIVISORS`→priorityFilter/
heroGearMatcher/archetypeScorer; `GEAR_MAXES`→enhancingTab; `SET_INDEX`/`SET_ABBR`→priorityFilter;
`applyAllFastRejects`/`SETS_BY_INDEX`/`SET_PIECES_BY_INDEX`/`FOUR_PIECE_SETS`/`TWO_PIECE_SETS`→optimizerTab).
`OptimizerTab`/`OptimizerGrid`/`PriorityFilter` imported + globally registered in inputHandler.js.
`PriorityFilter` ⇄ `OptimizerGrid` ⇄ `OptimizerTab` mutual calls all resolve; priorityFilter reuses
`ModificationFilter.enumerateModCandidates` (the single-source-of-truth shared with apply()). **Verified in sync:**
priorityFilter `getRequiredSets` and optimizerTab `applySetRequirementPreFilter` use identical per-set-format
unions (fmt 1→s[0,1] · 2/3→s[0] · 4→s[0,1] · 5→s[0,1,2]) — the "keep the two in sync" comment holds.

### 3. Gear folder — 8-file review + 1 deletion + cross-file pass — 2026-06-19

Frontend `4. JS\2. Gear & Enhancing Tab\3. Gear\` (8 files); no rebuild (renderer source). Full read of each →
fix → lint-clean (ESLint 0) → BOM strip → log. Files: constants.js (512), enums.js, reforgeConstants.js,
flatStatCalibration.js, mainStatFixer.js (DELETED), itemSerializer.js, itemAugmenter.js, reforge.js (972).

- **BUG (fixed): itemSerializer.js `deserialize` constructed `Item` with 10 positional args, but `Item` takes a
  single params object** (`function Item(params)` in models/item.js — `this.gear = params.gear; …`). So
  `params = element.gear` (a string) and every field on the rebuilt item was `undefined` — fully broken
  deserialization. Fixed to `new Item({ gear, rank, set, level, enhance, main, substats, name, heroName,
otherworldly })`. Latent because `deserialize` is currently never called (see flagged below); the live
  `serialize` (used by scanner.js) and `buildStat`→`Stat` (7 positional args, matches the class ctor) were both
  fine.
- **DEAD MODULE DELETED: mainStatFixer.js (122 lines).** Wired as `globalThis.MainStatFixer` but `.fix()` was
  never invoked anywhere (confirmed across the whole Source tree incl. bundle). Also written against an older
  stat-naming convention (`isCritChance`/`isCritDamage` test `'CriticalHitChance'`/`'CriticalHitDamage'` — the
  codebase uses the `…Percent` suffix — so crit main-stat fixing would have silently no-op'd if ever wired).
  **User approved deletion.** Removed the file + its import and `globalThis.MainStatFixer =` registration in
  `6. Shared\1. Core\inputHandler.js` + its `var MainStatFixer: any;` declaration in
  `5. TS\1. TS\globals.d.ts`. inputHandler.js re-verified `node --check` + ESLint clean; no dangling refs in source.
- **Modernization: itemAugmenter.js `const { v4: uuidv4 } = require('uuid')` → `import { v4 as uuidv4 } from
'uuid'`.** It was the lone file using CommonJS for uuid in an ES module; heroesTab.js + modificationFilter.js
  already use the ESM import. Behaviour identical (babel/webpack).
- **Lint/format:** stripped BOM on constants.js (only file in the folder with one); normalized 4 misaligned set
  entries in enums.js (`WARFARE`/`PURSUIT`/`FERVOR`/`WEAKENING` had extra spaces vs the other 19). `node --check`
  - ESLint clean on all 7 remaining files.
- **Verified sound, no changes:** reforgeConstants.js, flatStatCalibration.js (localStorage cache + old→new
  format migration + calibrate/reset wired to settings.js; event dispatch confirmed), reforge.js (data tables +
  reforge math; correctly uses the imported `plainStats` ARRAY with `.includes()`; `== null` idiom passes
  eqeqeq), constants.js (24 sets `setsByIndex` ↔ 24 `piecesBySetIndex` aligned; `Sets` import from enums valid),
  enums.js (all 5 exports consumed + globally registered).
- **Whole-folder comment pass (2026-06-19):** reforge.js — corrected the level-88 main-stat comment (it
  claimed "Attack/Health/Defense differ from level 85", but **Defense is 310 in both tables**; only Attack
  525→515 and Health 2835→2765 differ, and the %/Speed mains are identical) and removed a stale commented-out
  `if (!isReforgeable(gear)) … else` block in `augmentMaterial` (the active `if` already stands alone — no
  behaviour change). constants.js — reworded the misleading header ("isn't used as much as it should be" read as
  underused; it's actually referenced widely — changed to consolidation guidance). Other files' comments verified
  accurate (itemAugmenter `SET_KEY_TO_NAME`-mirrors-scanner note, flatStatCalibration JSDoc, enums/constants
  set-index notes); no comment anywhere in the folder references the deleted mainStatFixer.

Cross-file pass: contracts consistent. constants.js→`globalThis.Constants = require(...).default`; enums.js
5 exports all imported + registered (Gears/Sets/Ranks/Stats/Heroes); reforgeConstants→reforge import;
flatStatCalibration→itemSimulator/archetypeScorer/settings; reforge methods (`isReforgeable`, `getReforgeStats`,
`augmentMaterial`, `calculateMaxes`, `unreforgeItem`, `isReforgeableNow`) all present and consumed;
`ItemAugmenter.augment` used at 11 sites (importer×4, saves, optimizerTab, htmlGenerator, itemsTab×2, dialog×2);
itemAugmenter `SET_KEY_TO_NAME` ↔ scanner `setsByIngameSet` confirmed in sync (spot-checked the 7 newest sets).
**Resolved prior flag:** the `Reforge.*` cross-folder dependency flagged in the Enhancing Tab pass is satisfied —
`Reforge.calculateMaxes`/`isReforgeable` exist here; the `reforgedWss`/`wss` fields enhancingTab reads are
**backend-computed** (returned in the optimization response — never assigned in frontend JS, by design).

Observations (not bugs, flagged for later):

- **itemSimulator.js (Enhancing Tab folder) duplicates reforgeConstants tables locally** (`plainStats`,
  `plainStatRollsToValue`, `critDamageRollsToValue`, `speedRollsToValue`) instead of importing them — and its
  local `plainStats` being a `new Set` (vs the exported array) is exactly what caused the `.includes` bug fixed
  in the Enhancing Tab pass. Recommend importing from reforgeConstants to remove the drift.
- **itemSerializer.js `deserialize` + `serializeToArr` are currently uncalled** (only `serialize` is live). Kept
  (deserialize is the natural inverse of the live serialize, now correct) but candidates for pruning if the
  round-trip path stays unused.
- **enums.js `Heroes`/`Ranks`/`Stats` globals may be vestigial** (registered, but `Heroes` is a 1-entry Angelica
  stub) — verify readers when `6. Shared` / global-usage is swept.

### Enhancing Tab folder — 3-file review + cross-file pass — 2026-06-19

Frontend `4. JS\2. Gear & Enhancing Tab\2. Enhancing Tab\` (3 files); no rebuild (renderer source). Full read
of each → fix → lint-clean (ESLint 0) → BOM strip → log. Files: enhancingTab.js (echarts gauge/bar/GS/bars
panels), gearRating.js (thin ArchetypeScorer/ArchetypeStore wrapper), itemSimulator.js (25k-iteration Monte
Carlo enhancement simulator).

- **BUG (fixed): `Set.includes` is not a function — itemSimulator.js `applyReforgeBonus`.** `plainStats` is a
  `new Set([...])` but was queried with `plainStats.includes(substat.type)` (Set has `.has()`, not `.includes()`).
  This throws a `TypeError` every time `applyReforgeBonus` runs — i.e. for **any reforgeable item** (the common
  case; `Reforge.isReforgeable` is true for lv85 epic gear), which aborts the whole `simulate()` and blanks the
  Enhancing-tab GS chart. Fixed to `plainStats.has(substat.type)`. (Almost certainly introduced when the array
  was modernized to a Set without updating the call site.)
- **BUG (fixed): simulator could roll duplicate substats on Weapon/Helmet/Armor.** `possibleSubstatsByGear`
  takes a `substatTypes` (already-rolled types) param and Necklace/Ring/Boots filtered it out via
  `.filter((x) => x !== item.main.type && !substatTypes.includes(x))`, but Weapon/Helmet/Armor returned their
  pools **unfiltered**. E7 gear can't have duplicate substat types, so for non-Epic pieces (which have empty
  substat slots at low enhance → multiple random picks) the sim could assign the same type twice and skew the
  GS distribution. Applied the identical filter to all six slot types (W/H/A's fixed flat main isn't in their
  pool, so the `main.type` clause is a harmless no-op there; the dedup clause is the fix).
- **Dead code removed:** enhancingTab.js `calculateScoreTotals` (~25 lines) — defined, never called (only a
  commented-out `// var scores = calculateScoreTotals(item)` reference), and carried a mis-targeted
  `// eslint-disable-next-line @typescript-eslint/no-unused-vars` (that rule is off; the base `no-unused-vars`
  was the one flagging it). Removed function + directive.
- **Debug logging gated:** added the `_optDbg` (`window.__optDebug`) helper to enhancingTab.js and routed its 5
  `[EnhancingTab] …` / `redraw` debug `console.log`s through it. Kept the `console.error(e)` catch path.
- **Junk removed:** enhancingTab.js gauge-series had a leftover debug tooltip `formatter(value){ return
`asdffsd${value}`; }`. Removed only the formatter, **kept `tooltip: { trigger: false }`** — that flag
  suppresses the gauge's tooltip (overriding the chart-level `tooltip.formatter`), so dropping the whole block
  would have made the gauge start showing a tooltip on hover.
- **Lint/format:** removed stale `/* eslint-disable no-console */` (enhancingTab.js) and unused `i18next` from
  gearRating.js `/* global */`. Stripped BOM on gearRating.js (enhancingTab/itemSimulator had none).
  `node --check` + ESLint clean on all 3.
- **Whole-folder comment pass (2026-06-19):** enhancingTab.js — removed a large dead commented-out scratch block
  in `redrawEnhanceGuide` (old speed-max `console.warn` debugging + replaced `statsLeft/statsRight` DOM rendering,
  including a `// var scores = calculateScoreTotals(item)` line referencing the function deleted in the per-file
  pass); removed dead commented-out code in `initialize` (`// ItemAugmenter.augment([item])` + a double-commented
  `tab2label` listener referencing the obsolete `module.exports` pattern) and the commented-out `setItem` method
  stub; removed an obsolete `// option.yaxis.labels.formatter …` line (ApexCharts API — this file uses echarts).
  Kept the live chart-deferral explanation and the dormant `// position:` alternative-layout hints in buildBars
  (valid alternatives, not inaccurate). itemSimulator.js — corrected the `else`-branch comment (was "Normal gear
  (all rolls) and otherworldly base drop (j=0)" but otherworldly short-circuits the first branch, so this path is
  standard non-otherworldly percent/crit/speed rolls only) and documented the now-uniform dedup filter in
  `possibleSubstatsByGear` (excludes main-stat type + already-rolled types). gearRating.js — no comments to audit.

Cross-file pass: contracts consistent — enhancingTab→`ItemSimulator.simulate` (`{gsArr, moddedGsArr}`) +
`getSimulationN()`; enhancingTab→`GearRating.rate` (`[{id,name,score}]`); gearRating→`ArchetypeScorer.scoreAllArchetypes(item, archetypes)`

- `ArchetypeStore.getArchetypes/saveArchetypes` + `DEFAULT_ARCHETYPES` import; itemSimulator→`FlatStatCalibration.getWeights()`
  (`{atk,hp,def}`) with the `flatStatCalibrationChanged` re-calibration event verified dispatched (flatStatCalibration.js:119/139)
  and listened (itemSimulator.js:175). All three modules imported + globally registered in inputHandler.js
  (EnhancingTab also `.initialize()`d). **Flagged (cross-folder dep, verify in `3. Gear` sweep):** enhancingTab +
  itemSimulator depend on `Reforge.calculateMaxes` / `Reforge.isReforgeable` and the `reforgedWss` / `reforgedMax`
  fields Reforge sets — `Reforge` and `FlatStatCalibration` live in the sibling `3. Gear` folder.

## 2026-06-17

### Gear Tab folder — 6-file review + cross-file pass — 2026-06-17

Frontend `4. JS\2. Gear & Enhancing Tab\1. Gear Tab\` (6 files); no rebuild (renderer source). Full read of
each file → fix → lint-clean (ESLint 0) → BOM strip → log. Files: forceFilter.js, heroGearMatcher.js,
locator.js, modificationFilter.js (564), itemsGrid.js (718), itemsTab.js (895). All logic verified sound;
the substat-mod variant engine, force-filter AND/OR modes, hero-gear matcher scoring, and in-game locator
are correct.

- **BUG (fixed): stale `getBaseStatsByStars` call signature in itemsGrid.js (drawPreview).** Called
  `HeroData.getBaseStatsByStars(item.equippedByName, true, 6)` but the current signature is `(name, stars)`
  — `true` landed in `stars` and the `6` was silently dropped. Behavior was accidentally correct (`true === 5`
  is false ⇒ the 6-star branch runs, which is what the preview wants), but it's a leftover from a signature
  refactor (`true` was once a `fullyAwakened` flag) and the 5-star path was unreachable. Fixed to
  `getBaseStatsByStars(item.equippedByName, 6)`. ~~**Flagged, not fixed (out of folder):** the identical stale
  call exists in `7. Gear Analysis Tab\gearAnalysisTab.js:860`~~ → **FIXED 2026-06-19** (see the gearAnalysisTab.js
  entry at the top of this log).
- **Dead code removed:** itemsTab.js `VALID_MAIN_STATS` (per-slot main-stat table, ~21 lines) was defined,
  never referenced, and not exported — an unwired "for gear-aware stat filtering" stub. Removed (recoverable
  here if that feature is ever wired up).
- **Debug logging gated:** added the `_optDbg` (`window.__optDebug`) helper to itemsTab.js (routed all 13
  `[ItemsTab] …` / "Updated filters" `console.log` debug calls through it) and to modificationFilter.js (gated
  the `[MOD] pruned … variant(s)` diagnostic). Kept legit `console.error`/`console.warn` error paths.
- **Lint/format:** removed leftover `console.log('!!! itemsGrid', …)` debug line; removed unused `Grid` from
  itemsGrid.js `/* global */`; removed 7 stale `eslint-disable` directives across the folder
  (`@typescript-eslint/no-use-before-define` + `no-console` in itemsGrid/itemsTab/modificationFilter, the unused
  `/* global $ */` in forceFilter, the `no-console` disable in heroGearMatcher, and 2 `no-underscore-dangle`
  next-line disables on `element._tippy` in locator). Stripped BOMs where present. `node --check` + ESLint clean
  on all 6.

Cross-file pass: all mutual contracts consistent — itemsTab↔itemsGrid (`refreshFilters(filters)`, async
`redraw`, `getSelectedGear`, `editedItem`; `isExternalFilterPresent`/`doesExternalFilterPass` callbacks),
itemsGrid→`HeroGearMatcher.applyCurrentScores`, itemsTab→HeroGearMatcher (set/save/load/getDefaultConfig),
heroGearMatcher→`HeroData.getBaseStatsByName` + `ROLL_DIVISORS` import, locator→`Constants.ingameStatToStatType`,
modificationFilter `enumerateModCandidates` reused by priorityFilter. External globals verified present +
registered (ArchetypeScorer, ArchetypeStore, HeroData, Constants, Settings). substatFilter is intentionally an
external filter (handled in itemsTab `passesSubstatFilter`, not an AG-Grid column filter — the empty `if` block
in itemsGrid is documented as such).

#### Whole-folder comment pass + holistic re-review — 2026-06-19

(This folder was swept first, before the comment-maintenance rule. Re-passed for comment accuracy + dead-code
hygiene, which surfaced a real bug the original pass introduced.)

- **BUG (fixed): `_optDbg` infinite recursion in itemsTab.js.** The original sweep gated 13 debug logs by
  `replace_all` of `console.log(` → `_optDbg(`, which also rewrote the `console.log(...args)` _inside the helper
  body_ into `_optDbg(...args)` — so the logger called itself. Harmless while `window.__optDebug` is off (the
  `if` is false), but enabling debug mode makes the first `_optDbg(...)` call recurse until the renderer crashes
  (RangeError: max call stack). ESLint can't catch it (valid syntax). Fixed the helper body back to
  `console.log(...args)`. (Confirmed via codebase-wide scan that no other `_optDbg` helper has this — modificationFilter.js
  / enhancingTab.js / multiOptimizerTab.js all correctly call `console.log`.)
- **BUG (fixed): active junk in itemsGrid.js.** `Tooltip.displayItem('item1', 'asdf')` ran on every grid init —
  `Tooltip.displayItem(el, html)` calls `tippy('#'+el, { content: html })`, so this attached an "asdf" tooltip
  to `#item1`. Leftover test scaffolding (no shipped tooltip says "asdf"). Removed it + the now-unused `Tooltip`
  entry from the `/* global */` directive.
- **Dead commented-out code removed:** itemsGrid.js — 6 blocks: `// valueFormatter: numberFormatter` and
  `// {…cellRenderer: renderActions}` (both reference symbols that don't exist), the stale
  `// refreshFilters: (setFilter, …)` old signature, a redundant `// onRowSelected: onRowSelected`, the
  `// SAMPLE OR FILTER` scratch block, and the `// Testing purposes` / `// Reforge.calculateMaxes(...)` scratch
  (kept the active `Reforge.unreforgeItem(event.data)` — its `unreforged*` output is consumed by htmlGenerator's
  preview). locator.js — a commented-out alternative `filteredItems` filter. itemsTab.js — a dead
  `// setupClearListener("clearSubStatFilter", …)` line (the inline handler replaced it).
- **BOM:** itemsGrid.js had a **regressed BOM** (the original pass recorded none — re-added by an editor/tool
  save since); stripped again.
- **Verified clean, no changes:** forceFilter.js, heroGearMatcher.js, modificationFilter.js — comments accurate
  and valuable (the "why" notes on the removed force-filter early-return, the stack-safe `reduce`, the LRU caches,
  and the `enumerateModCandidates` single-source-of-truth contract all match current code). Kept valid optional
  markers (itemsGrid `// Mconf`/`// Material` disabled columns reference real fields). All 6 files `node --check`
  - ESLint clean.

### multiOptimizerTab.js — bug fix + debug gating + BOM/lint cleanup — 2026-06-17

Frontend `4. JS\…\2. Multi-Hero Optimizer Tab\multiOptimizerTab.js` (1480 lines); no rebuild. Full read of
the multi-hero optimizer (per-card grids, parallel run queue, cross-hero gear exclusion). Well-structured —
the start-queue (PARALLEL_SLOTS=2), per-card executionId/progressTimer lifecycle, stack-safe aggregation
(reduce, cites the single-optimizer G4 fix), and getRows failCallback handling are all sound.

- **BUG (fixed): dead "same hero already selected" guard.** The hero-dropdown change handler compared
  `heroId === multiOptimizerHeroes[index].hero` (a string id vs the hero OBJECT) — always false, so the
  short-circuit never fired. Changed to `heroId === multiOptimizerHeroes[index].hero?.id`. (Low practical
  impact — a `<select>` doesn't fire `change` for re-selecting the same option — but the comparison was wrong.)
- **Debug logging gated:** added the `_optDbg` (`window.__optDebug`) helper and routed 11 ungated debug calls
  through it (8 `console.log` + 3 debug `console.warn`: heroes dump, `PERMUTATIONS:`, draw-preview, modded-gear,
  filter-response, row-selected, selected-row ×2, start-request, sending-request, response-received). Kept the
  `console.error` error paths and the legit validation-abort `console.warn`.
- **Lint/format:** stripped the UTF-8 BOM (re-encoded UTF-8 no-BOM), removed the unused `Grid` from
  `/* global */`, and removed the 2 unused `eslint-disable` directives (`@typescript-eslint/no-use-before-define`,
  `no-console`). `node --check` + ESLint clean.

Noted, not changed: `getRows` reads `heroId`/`optimizationRequest` from the single-optimizer DOM (`inputHeroAdd`)
but fetches results by the per-index `executionId` — the request fields are vestigial in the executionId-driven
result path (mirrors the single optimizer), so harmless. The `arrowKeyNavigator(this, …)` `this`-is-undefined is
the same app-wide legacy param noted for the other grids.

#### Whole-file comment re-pass — 2026-06-19

Re-passed for comment accuracy + dead-code hygiene (the per-file bug-fix pass above predates the
comment-maintenance rule). No bugs; the file is modern and lint-clean.

- **Dead commented-out code removed:** 4 dead gridOptions handler lines — `// onRowClicked: onRowClicked`,
  `// onRowSelected: provideOnRowSelected(grid)` (a stale signature missing the `index` arg; the real wiring is
  post-creation at `grid.gridOptions.onRowSelected = provideOnRowSelected(grid, index)`), `// onCellMouseOver:
cellMouseOver`, `// onCellMouseOut: cellMouseOut` — the referenced `onRowClicked`/`cellMouseOver`/`cellMouseOut`
  handlers don't exist in this file. Kept the valid `// suppressNavigable` option marker and the `// dac` disabled
  column (consistent with optimizerGrid).
- **Verified:** the `_optDbg` helper correctly calls `console.log` (NOT the itemsTab recursion bug); the "why"
  comments (baseStats-on-editFilters fix, cross-hero self-exclusion fix, spread→reduce/G4, ag-grid v35
  `setGridOption('datasource')`, failCallback teardown) all match the current code. `node --check` + ESLint clean.

### Fribbels Hero Library — fribbelsLibrary.js + fribbelsPriorityFilter.js review + trio cross-file pass — 2026-06-17

Frontend `4. JS\…\2. Fribbels Hero Library\` (fribbelsLibrary.js 970 lines, fribbelsPriorityFilter.js 541);
no rebuild. Full read of both — no logic bugs.

- **fribbelsLibrary.js** (orchestrator: AWS community-builds fetch, filter/summary UI, apply-to-optimizer):
  removed unused `$` from `/* global */` (no jQuery used) + the unused `/* eslint-disable no-console */`
  (no-console is off; the console.error/warn error paths don't need it). Defensive event wiring (`?.`) and
  good fetch error handling already in place.
- **fribbelsPriorityFilter.js** (website-mirroring BS score / stat derivation / skill-damage math): removed
  the unused `/* eslint-disable no-console */` (no `console.*` in the file). Set-bonus stripping (incl. the
  Torrent −10% HP) and the bsScore weights (CR×1.6, CD×1.14, SPD×2) verified internally consistent.

**Trio cross-file pass** (fribbelsGrid + fribbelsLibrary + fribbelsPriorityFilter): all API contracts hold —
every `FribbelsPriorityFilter.*` (7) and `FribbelsGrid.*` (5) call exists on the exported object; the grid's
cross-module `OptimizerGrid?.decorateCalcFields`/`getLoadedHeroCrp` are accessed defensively and exist. Set
handling consistent: library + priorityFilter use the Fribbels-API `set_*` keys (bridged via
`FRIBBELS_SET_KEY_TO_GAME_NAME`); `FRIBBELS_FOUR_PIECE_SETS` covers the same 13 four-piece sets as the
optimizer's `FOUR_PIECE_SETS` (separate key namespace, intentionally). All three: `node --check` + ESLint clean.

### fribbelsGrid.js — review + lint cleanup — 2026-06-17

Frontend `4. JS\…\2. Fribbels Hero Library\fribbelsGrid.js` (325 lines); no rebuild. Full read — clean
AG-Grid setup for the Fribbels Hero Library panel (gradient cell coloring, column defs, idempotent init,
defensive global access via `globalThis.OptimizerGrid?.`). No logic bugs.

- Removed the unused `/* eslint-disable no-console */` directive (no-console is off in eslint.config.mjs; the
  one `console.error` in the gradient catch is a legit error path). `node --check` + ESLint clean.

Noted, not changed: `aggregateCurrentHeroStats` uses `Math.max(...vals)` spread (the same pattern hardened to
`reduce` in optimizerGrid's G4) — safe here since the library holds only tens–hundreds of community builds.

### Optimizer set-enum data centralized (cross-file refactor) — 2026-06-17

Frontend `4. JS\…\1. Optimizer\` (rollDivisors.js + optimizerTab.js + priorityFilter.js); no rebuild.
Holistic cross-file review of the 4-file optimizer module found the gear-set metadata **duplicated** across
files (and twice within optimizerTab) — a divergence risk if the Java `Set` enum ever reorders. Centralized
it into `rollDivisors.js` (the existing constants module, alongside `GEAR_MAXES`) as the single source of
truth, then pointed every copy at it. **No behavior change** (verified value-identical, see below).

- **rollDivisors.js:** added `SETS_BY_INDEX` (canonical enum order) + derived `SET_INDEX` (name→index),
  `FOUR_PIECE_SETS`, `TWO_PIECE_SETS`, `SET_PIECES_BY_INDEX`, `SET_ABBR`.
- **optimizerTab.js:** replaced the 5 duplicated local defs (`_SETS_BY_IDX`, `_SETS_PIECES_BY_IDX`,
  `_SETS_FOUR_PIECE`, and the second copies `fourPieceSets`/`twoPieceSets`) with aliases to the shared
  constants. This also fixes the prior `_SETS_PIECES_BY_IDX` 25-vs-24 off-by-one (derived array is now 24).
- **priorityFilter.js:** `_SET_ABBR` → shared `SET_ABBR`; and `calculateBuildScore` set-bonus accesses now use
  `s[SET_INDEX.AttackSet]` etc. instead of magic indices (`s[2]`…), so they auto-follow `SETS_BY_INDEX` if the
  enum changes.
- **Verified value-preserving:** evaluated the new exports — all 13 `calculateBuildScore` `SET_INDEX` lookups
  resolve to the exact previous indices; `SET_PIECES_BY_INDEX` and `TWO_PIECE_SETS` equal the old arrays.
  `node --check` + ESLint clean on all three.

Whole-module note: cross-file API contracts all verified (every `PriorityFilter.*`/`OptimizerGrid.*` call
exists on the exported object; globals wired via inputHandler.js); duplicated set-bonus _rates_ across
calculateBuildScore / applyAllFastRejects / estimatePriorityStats agree (differences are intentional by role).

### priorityFilter.js — full review + lint cleanup — 2026-06-17

Frontend `4. JS\…\1. Optimizer\priorityFilter.js` (~1860 lines); no rebuild. Full read of the scoring engine
(calculateScore / calculateRankScore / calculateBuildScore / estimatePriorityStats / applyPriorityFilters).
**No logic bugs** — the roll-normalization, set-bonus math (mirrors Java StatCalculator), target/sweet-spot/
rank-factor bonuses, score+rank caches with self-invalidating hashes/fingerprints, the 9-roll budget
normalization, and the set-aware bucketed per-slot cut (incl. the non-moddable keep-originals net) are all
internally consistent and carefully invalidated. Lint-only cleanups:

- Removed the unused `/* eslint-disable no-console */` + its paired `/* eslint-enable */` around the
  `calculateBuildScore(verbose)` debug block — `no-console` is `off` in eslint.config.mjs, and those
  `console.log`s only fire when `verbose` is passed (the optimizerGrid row-click caller is already gated
  behind `window.__optDebug`).
- Removed the dead `allows` helper in `estimatePriorityStats` (the accessory logic uses `accStatContrib`).

`node --check` + ESLint both clean (0 problems).

### optimizerTab.js — deep logic review (null-guard bug + cleanups) — 2026-06-17

Frontend `4. JS\…\1. Optimizer\optimizerTab.js`; no rebuild (renderer reloads on relaunch). Full
line-by-line read of all 5.6k lines. The file is well-engineered (M4 stale-run token, M6 in-flight guard,
M12 timer ordering, L5 hold-to-repeat teardown, promise-caching, quota eviction all correct). Found one
real latent bug + minor cleanups; `node --check` + ESLint both clean after.

- **BUG (fixed): dead null-guard in `loadPreviousHeroFilters`.** `const request = hero.optimizationRequest;`
  dereferenced `hero` BEFORE the `if (!hero) return;` guard on the next line — so a null `heroResponse.hero`
  (empty roster / no hero selected) threw a TypeError and the guard never ran. Moved `if (!hero) return;`
  above the dereference.
- **Robustness: `_applySlotFilterSliders` unguarded rangeslider deref.** `querySelector(...)['rangeslider-js']`
  would throw on a partially-built multi card; its sibling `_setSliderVal` already guards null. Added the
  matching `if (sliderEl?.['rangeslider-js'])` guard.
- **Debug leftovers gated:** two `console.warn`s that logged payloads on every action (`'skillOptions'`,
  `'Optimization filter response'`) → routed through the existing `_optDbg` (`window.__optDebug`) helper.
- **No-op removed:** `.filter(...).map((s) => s)` in `_applyArchetypeByName` — dropped the redundant map.

Noted, not changed (not bugs): `_SETS_PIECES_BY_IDX` (25) vs `_SETS_BY_IDX` (24) length mismatch is harmless
(guarded by the G7 `if (setName)` check); Force/Must-Have/score-floor inputs read non-indexed in
`getOptimizationRequestParams` is by-design (single-optimizer-only, confirmed by the `if (!index)` restore guard).

### optimizerTab.js — ESLint cleanup (dead code) — 2026-06-17

Frontend `4. JS\…\1. Optimizer\optimizerTab.js` (5662→5625 lines); no rebuild (renderer reloads on relaunch).
Review of this 5.6k-line core file: parses clean, no BOM, console logging already gated via `_optDbg`/
`window.__optDebug` (the 2 `console.log` hits are the helper body + a comment, not ungated). ESLint went
**18 warnings → 0**, all dead-code/mechanical (no behavior change):

- **5 unused `eslint-disable` directives** removed — 2 file-level (`@typescript-eslint/no-use-before-define`,
  `no-console`) + 3 inline `@typescript-eslint/no-unused-vars` that targeted the WRONG rule (that prefix is
  off; the real warning came from base `no-unused-vars`, so they suppressed nothing).
- **2 unused `/* global */` names** (`Reforge`, `Grid`) and **1 unused import** (`GEAR_MAXES`, kept
  `applyAllFastRejects`) removed.
- **3 dead functions** removed (`setSort4Piece`, `isFourAndTwoPieceSets`, `isTwoAndTwoAndTwoPieceSets` — only
  their definitions existed) + **1 unused local** (`const mainFilters = Selectors.getGearMainFilters()`).
- **2 write-only module vars removed with their writes:** `currentFilteredItems` (decl + its 1 write; memory
  M4 confirmed no readers) and `resized` (decl + 2 dead writes). For `resized`, KEPT the real behavior — the
  `ipc.on('resized', …)` handler still calls `fixSliders()`; only the never-read flag (`resized=true`/`=false`,
  set true→false synchronously) was stripped. Abandoned flag, not a working feature.
- **4 unused `catch (e/err/e2)` params** → optional catch binding `catch {` (carefully anchored — `catch (err)`
  appears 2×, `catch (e)` 10×; only the genuinely-unused ones were touched).

`node --check` passes; ESLint reports 0 problems.

### optimizerGrid.js — debug-log gating + BOM strip + lint cleanup — 2026-06-17

Frontend `4. JS\…\1. Optimizer\optimizerGrid.js`; no rebuild (renderer reloads on relaunch). Full review:
logic sound, parses clean, defensive error handling intact (the G1/G4/G6 audit guards), datasource live +
restored paths both `failCallback` correctly. No functional bugs — only leftover-debug/consistency cleanups
(same category as optimizerTab.js's L3 console gating):

- Gated `console.log('Aggregated', currentAggregate)` (fired on EVERY datasource fetch/scroll) behind
  `window.__optDebug` — matches optimizerTab.js's toggle.
- Gated the per-row-click build-score breakdown block (`PriorityFilter.calculateBuildScore(…, true)`, whose
  return value was discarded — it ran purely to log) behind `window.__optDebug`. Now it only recomputes when
  actively debugging in DevTools (kills console noise + a wasteful recompute on every result-row click).
- Stripped the file's UTF-8 BOM (`ef bb bf`) — its siblings (optimizerTab.js etc.) have none; harmless but
  inconsistent. Re-encoded UTF-8 no-BOM. `node --check` passes.
- Made the file fully ESLint-clean (ESLint 9+/flat config warns on unused-disable directives by default — this
  is what surfaced it): removed 2 unused `eslint-disable` directives (`@typescript-eslint/no-use-before-define`
  — rule not enabled in eslint.config.mjs; `no-console` — set to `off` there), dropped the unused `Grid` from
  the `/* global */` list, and converted the 4 unused `catch (e)` blocks to optional catch binding `catch {`.
  ESLint now reports 0 problems for the file (was 7 warnings).

Left intact: the `console.error` calls (legitimate error paths). Noted non-issue: `arrowKeyNavigator(this, …)`
passes `this` (undefined in ESM) — but every grid does this identically and nav works, so it's an app-wide
legacy param, not a bug here.

### 2.CSS holistic cross-file review — `a` link cascade bug — 2026-06-17

Frontend `2. CSS\` (style.css + app.global.css); no rebuild needed. Found by reviewing the folder as a whole
(load order: style.css link → darktheme.css link → **app.global.css injected last** by style-loader).

- **Bug: bare `<a>` links were `white` in every theme.** `app.global.css a { color: white }` (electron-react
  boilerplate default) is injected after both `<link>`s, so at equal specificity it overrode darktheme.css's
  `a { color: var(--link-blue) }`. Effect: **invisible** white-on-white links in light mode (e.g. Importer
  GitHub links, language toggles); white-not-blue in dark mode (why it went unnoticed — dark mode is the daily
  driver). Fix: app.global.css `a` → `color: var(--link-blue)`, and added `--link-blue: #0d6efd` to style.css
  light `:root` (accessible blue on white; darktheme keeps its brighter `#1e90ff` for dark backgrounds). Links
  are now correctly blue in both themes.

Verified no other cross-file collisions: `[body]` color resolves per-theme correctly (app.global only overrides
`font-family` to Arial over style.css's unloaded 'Overpass' — no visible effect); `[input]` darktheme only adds
dark colors; keyframes namespaced (`awn-*`); all var refs now resolve in both themes.

### style.css — light-mode --font-color fix + vestigial-var cleanup — 2026-06-17

Frontend `2. CSS\style.css` (4537→4521 lines; braces 731→728, balanced); no rebuild needed. Structural pass
was clean: balanced braces, 0 empty rules, 1 duplicate selector (fixed below), no broken `var()` except the
two undefined vars below.

- **Light-mode `--font-color` gap (real latent bug).** style.css's light `:root` defined `--input-color`,
  `--inactive-color`, `--bg-color` but NOT `--font-color` (that var only existed in darktheme.css). The app
  **defaults to light** (`darkmode.js: let dark = false`), so the 15 `var(--font-color)` uses with no fallback
  had no defined color in the default theme and only survived by inheriting `#333` from `body`. Fix: added
  `--font-color: #333;` to style.css `:root` — one line, fixes all of them, harmless to the 7 sites that already
  had `, #333` fallbacks, and dark mode still wins (darktheme.css `:root` overrides it later in the cascade).
- **Undefined theme vars `--color-primary` / `--color-secondary`** (used at old lines 3667/3681, defined
  nowhere in CSS or JS). Removed: the `.darkModeToggleContainer` `background: var(--color-secondary)` (was
  resolving to transparent anyway) and the two **dead** child rules `.darkModeToggleContainer h1` /
  `… button` (that container holds only a label+checkbox+span; the `<h1 class="sr-only">` is a sibling, not a
  child). Both vars now have 0 usages.
- **Merged the duplicate `.editGearStatLabel` block** (was defined twice — non-conflicting; consolidated
  `flex-shrink: 0` into the main block).

Not done: a full dead-_selector_ audit (cross-referencing every class against HTML + JS-generated classes) —
larger/error-prone, available as a separate pass on request.

### darktheme.css — removed dead .fribbels-builds-table rules — 2026-06-17

Frontend `2. CSS\darktheme.css`; no rebuild needed (rules matched nothing).

- Removed the 4 `.fribbels-builds-table` dark-mode rules (`th`, `td`, `tbody tr:hover td`,
  `tbody tr.fribbels-selected td`). Confirmed dead: the Fribbels builds list was migrated to an ag-grid
  (`fribbels-builds-grid` / `ag-theme-balham`), and `.fribbels-builds-table` appears nowhere — not in
  app.html, JS, or even style.css (this file was its only reference). 905→884 lines; braces 179→175 (still
  balanced); also cleared 2 of the file's 3 `!important`s.
- Rest of file verified clean: no undefined `var()` refs, all `:root` colors resolve, the 6 `--ag-*` vars
  are deliberate AG-Grid theme overrides (consumed by AG-Grid internally, not dead).

Left as-is (observations, not fixed): bare `.active` selector (line ~447) is broad — paints every `.active`
element with inactive-grey in dark mode (gear-analysis toggles, bottom tabs); likely meant `.collapsible.active`,
but possibly harmless — needs a visual check before touching. Also many newer `fribbels-*`/`mod-*` rules use
hardcoded hex instead of the `:root` vars (cosmetic, contrary to the file's own header rule).

### chosen.css removed (dead vendored lib) + manifest audit — 2026-06-17

Frontend `2. CSS\`; no rebuild needed (file was loading nothing).

- **Deleted `2. CSS\chosen.css`** (Chosen 1.8.7 jQuery-plugin stylesheet, ~12 KB). Confirmed orphan: not
  `<link>`ed in app.html, not imported in any TS/JS, no `.chosen()` calls, not in either package.json, and
  no `chosen*.js` library present — Chosen was replaced by `multiple-select` (which IS linked). The "chosen"
  hits in renderer.dev.js are just the English word in code comments.
- **Manifest completeness audit** (renderer `6. JSON\1. LOCK\2. JSON\package.json`, 26 deps): every runtime
  bare-import resolves to a declared dep, an Electron-runtime module, or a Node builtin — **nothing missing**.
  The lone flag `tinycolor2` is a false positive: it appears only in a comment + a type-only
  `declare module 'tinycolor2'` in `5. TS\1. TS\declarations.d.ts` (types for the declared `tinygradient`),
  so it correctly stays a transitive, not a direct dependency.

### app.global.css review — font + boilerplate-override fixes — 2026-06-17

Frontend `app.global.css` (`1. App/2. Frontend/1. Source/2. CSS/app.global.css`); no rebuild yet (sweep).
Note: this file is NOT `<link>`ed in app.html — it's imported by `index.tsx` and bundled into
`renderer.dev.js`, so style-loader injects it at runtime AFTER `style.css`'s `<link>`; equal-specificity
`body`/`h2`/`li` rules here therefore win the cascade over style.css.

- `body` font-family: generic fallback was `serif` behind an Arial/Helvetica (sans-serif) stack — wrong
  family class. Changed to `sans-serif` and quoted the multi-word `'Helvetica Neue'`.
- `h2 { color: #fff }` → `color: var(--font-color, #333)`. White headings were invisible in light mode;
  now theme-aware (dark theme sets `--font-color` #e2e2e2, light falls back to #333). Matches style.css's
  established `var(--font-color, #333)` pattern.
- Removed `@import '~@fortawesome/fontawesome-free/css/all.css'` (+ its boilerplate comment) — app.html
  already `<link>`s the same file (line 20), so Font Awesome was loading twice.
- Restored decimal numbering for the Importer tab's instruction `<ol>` steps, which the global
  `li { list-style: none }` reset had been suppressing. Scoped to `.importerWrapper ol li` (+ `ol`
  padding) so the global no-bullets reset is untouched for every other list.

Remaining observation (not changed): `a { color: white }` has the same light-mode-invisibility risk as the
old h2 rule, for links that fall through to the generic rule (e.g. importer GitHub links). Left as-is —
the tab-header links may intentionally rely on white-on-dark. Also `chosen.css` appears to be another
unlinked orphan (0 `<link>`s in app.html) — flagged for when the sweep reaches it.

### app.html review — markup cleanups — 2026-06-17

Frontend `app.html` (`1. App/2. Frontend/1. Source/1. HTML/app.html`); **no rebuild** (HTML loads on
relaunch). Full-file review: HTML parses with zero mismatched tags, `<div>` balance exact (838/838),
798 unique ids with no duplicates, all `<label for>` targets / inline handlers / script + CSS includes
resolve. Only minor leftover-markup issues found and fixed:

- Removed stray empty `id=""` on the "Weapons" `<text>` label in the Filter/Search details panel
  (the sibling Helmets/Armors/… labels carry no `id`, so this was a leftover stub).
- Stripped the invalid `type="text"` attribute from the 3 `<textarea>`s (scan/export outputs:
  `loadFromGameExportOutputText`, `loadFromGameHeroesExportOutputText`, `exportOutputText`). `textarea`
  has no `type` attribute; browsers silently dropped it.

Not changed (pre-existing legacy markup, renders fine — left as-is): 34 non-standard `<text>` elements
used as inline text, and the `value=""` no-ops on the textareas.

## 2026-06-16

### Optimizer deferred refactors (cleared from New Bugs.md backlog) — 2026-06-16

All frontend JS (optimizerTab.js, multiOptimizerTab.js); **no rebuild** (frontend bundle reload only).
Both files syntax-checked clean. These were the larger reworks deferred from the optimizer deep-dive
("bugs now, refactors after").

- **L8** `multiOptimizerTab.js` — removed the no-op `numberFormatter` `valueFormatter` (returned
  `params.value` verbatim — identical to no formatter) from the grid `defaultColDef`, and deleted the
  function.
- **L5** `optimizerTab.js` — the hold-to-repeat +/- step buttons (slot-filter sliders + priority spinners)
  could run away when the pointer was released off the button (only the button's own mouseup/mouseleave
  stopped them). Factored the two duplicated implementations into one module-scope
  `addRepeatClick(btn, action)` with a document-level `mouseup`/`pointerup` + `window` blur guard so the
  repeat always stops.
- **M6** `optimizerTab.js` — synchronous double-submit guard for `submitOptimizationRequest`. The backend
  `getOptimizationInProgress()` check is awaited, so two rapid clicks could both pass it before either
  registered a run. The body moved to `_runOptimizationRequest()`; the public wrapper sets a
  `_submitInFlight` flag and clears it in `finally` (covers every inner early-return, so it can't wedge).
  Backend check + #17 re-run fingerprint remain the backstop once a run is dispatched.
- **M4** `optimizerTab.js` — stale-run generation guard in `recalculateFilters`. Rapid filter edits could
  resolve their awaits out of order and overwrite newer slot counts/heatmaps. Now captures
  `++_recalcGeneration` at entry and bails after the awaits if a newer call superseded it. Also routed the
  rapid slider handlers (per-slot step, "all slots %" box, global-slider drag, global step) through
  `debouncedRecalculate` (150ms). Note: `currentFilteredItems` turned out to be write-only (no readers
  anywhere in the JS tree), so only the DOM writes were at risk.
- **L3** `optimizerTab.js` — gated all 20 diagnostic `console.log` traces (the `[FILTER]` pipeline, the
  `[submitOptimizationRequest]`/`[updateProgress]` traces, `ADD/REMOVE BUILD`, `a1`, etc.) behind a new
  `_optDbg(...)` helper that logs only when `window.__optDebug === true` (toggle live in DevTools, no
  rebuild). `console.error`/`console.warn` left intact.
- **H5** `multiOptimizerTab.js` — ported the authoritative Build Score (Bscr) column from the single
  optimizer so multi rows rank/colour consistently across tabs. Added the `buildScore` column (backend
  sends it ×100 on every `getResultRows` row — same `OptimizationRequest` path — so display divides by 100;
  no `calculateBuildScore` fallback, since the shared `OptimizerGrid` base/targets belong to the
  single-optimizer pinned hero) and added `buildScore` to the per-hero heatmap aggregate. Sorting uses the
  existing backend `sortColumn` support.

### Optimizer deep-dive (deep-dive-look-elegant-pnueli) — bugs + safe cleanups — 2026-06-16

All frontend JS (optimizerTab.js, multiOptimizerTab.js, fribbelsLibrary.js); no rebuild. All three
syntax-checked. Larger refactors deferred per "bugs now, refactors after."

#### Critical

- **C1** `editGearFromIcon` now calls `invalidateItemsCache()` after `Api.editItems` — editing gear
  from the optimizer no longer leaves the next run scoring against stale (pre-edit) gear.

#### High

- **H1** `submitOptimizationRequest` `.catch` now clears `progressTimer` + overlay and warns — a backend
  rejection no longer strands the UI polling forever on a stuck spinner.
- **M12** the progress timer now starts _after_ `prepareExecution()` assigns the new executionId (no
  longer polls the just-deleted execution).
- **H2 + M2** "Reset" now nulls `slotPriorityConfigByIndex`/`setPriorityConfigByIndex` (hidden matrices no
  longer survive Reset); capture/restore round-trips them so Undo Reset restores them too (+ re-syncs
  global sliders).
- **H3** `loadPreviousHeroFilters` `!request` branch clears the matrices + slot substat/floor filters, so
  they don't leak from the previous hero onto a never-optimized one. Also fixed a latent footgun: the
  `currentHeroResponse` assignment now uses the resolved response (after the null-arg fallback fetch).
- **H4** multi-optimizer `editFilters` reads `baseStats` from the fetched `heroResponse` (was
  `heroIndex.baseStats` = undefined → saved request omitted base stats).

#### Medium

- **M3** `loadPreviousHeroFilters` now restores the 22 substat-force min/max inputs (were serialized but
  never written back → stale values bled across hero switches and got re-saved).
- **M5** `addBuild`/`equipSelectedGear` use `row.mods?.some(Boolean)` (no TypeError on rows lacking mods).
- **M7** multi `aggregateCurrentHeroStats` uses reduce-based min/max (no `Math.max(...spread)` stack
  overflow at 500-row blocks) + a `count === 0` guard (no NaN/Infinity on empty result sets).
- **M8** multi `getDataSource` `.catch` calls `failCallback()` + clears loading (grid recovers instead of
  spinning forever on a fetch error).
- **M9** multi `filterMultiGridItems` mutual-exclusion compares `multiHero.hero.id` (was `multiHero.id`,
  always undefined). Plus the `multiRemoveAll`/`multiDeselectAll` loops now start at `length - 1`.
- **M11** fribbels `statsText` coerces `(row.ehp/ehps/dmg/mcd ?? 0).toLocaleString()` — old presets
  missing those fields no longer throw and abort restore.

#### Cleanups

- **L1** removed the dead `items.sort((a,b) => a.set - b.set)` no-op (string subtraction → NaN).
- **L6** `_setSliderVal` null-guards a missing element (won't abort restore mid-way).
- **L7** dropped the unused `overridePermutations` param from `warnParams` (+ its eslint-disable).

**Dropped / not bugs (verified):** M10 (would re-break BUG-11 — `_restoredRows.length` is the intended
total); M1 (the `'Cached — re-run to update'` banner already warns on every cache restore — silent-stale
premise was wrong); L2 globalFromMatrix (averaging over all legal cells is the correct inverse of the
broadcast; authored-only would over-state); L4 (both clear-fn call sites already `recalculateFilters()`).

**Deferred (refactors, per user):** H5 (port the Bscr column + `stampBuildScore` into multi), M4
(`recalculateFilters` stale-run generation guard), M6 (double-submit guard — needs a wrapper restructure
to avoid wedging on early returns), L3 (broad debug-`console.log` cleanup), L5 (shared button auto-repeat

- document-level mouseup), L8 multi `numberFormatter` no-op removal, IMP-1/IMP-3 from the New Plan audit.

### "New Plan by Plan Agent" optimizer-tab audit — verified + partial fix — 2026-06-16

Verified all 18 items against current code (most already fixed or stale). Applied the still-open
genuine items (JS only, no rebuild; syntax-checked):

- **BUG-A2 (HIGH)** — `readNumber`/`readCheckbox` now null-guard `getElementById` (mirroring `readFloat`),
  so a missing form element returns undefined/false instead of throwing `TypeError` mid-request
  (reachable via `${index}`-suffixed multi-hero IDs).
- **IMP-2 (MED)** — `OptimizerTab.drawPreview` wrapped in try/catch; a backend failure on
  `Api.getItemsByIds`/`getHeroById` now warns instead of an unhandled rejection + blank preview.
- **IMP-7 (LOW)** — `pinCurrentBuildRow` snapshots the row (`{ ...row }`) so a later grid refresh can't
  mutate the pinned build before Compare.
- **BUG-A8 (LOW)** — added the intent comment on the `inputSubstatMods → inputPredictReforges` coupling.

Already fixed/stale (no action): BUG-A3, BUG-A5, BUG-A7 (fixed); BUG-A6, OPT-1, OPT-3, IMP-5
(stale/reworked); IMP-6 (verified live — not dead code).
Deferred (optional, not correctness bugs): BUG-A4 (preset-delete confirm — needs a confirm-dialog flow;
presets are cheap to recreate), IMP-1 (table-driven `loadPreviousHeroFilters` refactor), IMP-3
(consolidate the 2 artifact blocks — note the `+=` vs `=` divergence), OPT-2 / OPT-4 (marginal perf).
IMP-4 (debug-log spam) is folded into the deep-dive plan's log-cleanup item.

### Modification System (cuddly-moon plan) — verified ALL DONE — 2026-06-16

All 3 items already implemented in current code: mod stat-application branches on `useReforgeStats`
(HeroesRequestHandler), permutation overflow guarded by `Math.multiplyExact` + `SETTING_MAX_PERMUTATIONS`
(OptimizationRequestHandler), dead `getModItems` endpoint removed. No changes needed.

### Java backend bug-sweep (HeroesRequestHandler / OptimizationRequestHandler) — 2026-06-16

From BUGS.md "Low" open items. JAR rebuilt via `build_backend.ps1` (BUILD SUCCESS, deployed to
`1. Master/3. Jar/backend.jar`). **Restart the app to load the new JAR.** NOTE: the numbered source
folders (`4. Handler/` etc.) are **hardlinked** to the Maven-compiled `com/fribbels/` tree (the pom
excludes the numbered folders), so editing either path updates both.

- **clearNullBuilds redundant `getBaseStatsByName` (HeroesRequestHandler.java).** Method now takes
  `baseStats` and uses the caller's already-fetched value (both call sites: the `size != 6` early
  return and the normal path); removed the redundant re-fetch. Eliminates a per-recalc DB lookup and
  the NPE-if-name-has-no-basestats risk.
- **CPU/GPU `maxReached` size overshoot (OptimizationRequestHandler.java).** The result-size calc
  `Math.min(5000000, maxReached==MAXIMUM_RESULTS-1 ? MAXIMUM_RESULTS : resultsCounter.get())` missed the
  GPU path (which sets `maxReached=MAXIMUM_RESULTS`, not `-1`), so a full GPU run sized from the
  overshooting `resultsCounter` and could exceed the `resultHeroStats` array when `MAXIMUM_RESULTS < 5M`.
  Replaced with `Math.min(MAXIMUM_RESULTS, resultsCounter.get())` — correct for both paths (both only
  write at indices `< MAXIMUM_RESULTS`).
- **Main.interrupt** — already `volatile` in current code; the BUGS.md entry was stale (no change).

Deferred: `ItemsRequestHandler.mergeItems` "over-constrained ingame-ID branch" — no concrete repro and
high DB-corruption risk (it rewrites the whole item DB); left open in BUGS.md pending a failing case.

### estimatePriorityStats hint accuracy (priorityFilter.js) — 2026-06-16

Applied from plan `crispy-cooking-stardust.md`. Affects the priority HINT estimates only (the
projected ATK/HP/DEF/… boxes + the inverse "type a target → priority" calc), NOT the optimizer's
actual build ranking. JS only, no rebuild. Node syntax-check passed.

- **Bugs 1-3 — Left-side substat overcount (~1.5×).** `leftAtkRolls`/`leftDefRolls`/`leftHpRolls`
  used `((sum) / 2) * 3`, inflating the Weapon/Helmet/Armor substat estimate 50% above the per-slot
  model the rest of the function uses (`accStatContrib` sums pct+flat per legal slot; SPD = roll ×
  eligible pieces). Fixed to the exact legal-slot sums — `2·pct + flat` (ATK, DEF), `3·pct + 2·flat`
  (HP) — and rewrote the misleading "intentional normalization" comment. Confirmed the `/2*3` was
  inconsistent with the function's own accessory/speed terms and not justified by the later
  `rollScale` budget cap (which is an independent global correction).
- **Bug 4 — Final multipliers ignored.** Return block now multiplies the ATK/HP/DEF totals by
  `1 + hero.finalAtkMultiplier/HpMultiplier/DefMultiplier / 100` (fields set by api.js, already used
  by `applyAllFastRejects`). SPD/CR/CD/EFF/RES have no such fields — unchanged.
- **Minor — Set-bonus floors.** `atkSetBonus`/`hpSetBonus`/`defSetBonus` now wrapped in `Math.floor`
  to match E7's in-game flooring (≤1 difference; SPD was already floored).

### Historical fixes — migrated from the old Bug Tracker (now `New Bugs.md`) — 2026-06-16

The completed `[x]` items that previously lived in the Bug Tracker, moved here so `New Bugs.md`
holds only open bugs. Verbatim; severity prefixes (Critical/High/Medium/Low) are in the text.

- [x] `app.html` — `mustHaveSubstatSelect` option values were abbreviations (`spd`, `cr`, etc.) instead of internal stat type names — must-have substat filter never worked
- [x] `pom.xml` — `maven-resources-plugin 3.3.1` rejected resource directories outside `${project.basedir}` — Maven build failed
- [x] **`api.js`** — OpenCL and "untested" error branches in `.catch()` never call `resolve()` or `reject()` — promise permanently pending, optimizer silently hangs forever
- [x] **`heroData.js`** — `fetchCacheConditional` saves JSON to disk before parsing — bad server response corrupts the local cache file, breaks every subsequent restart
- [x] **`ItemsRequestHandler.java`** — `mergeHeroes` NPE: `Collectors.groupingBy(Item::getIngameEquippedId)` throws on null `ingameEquippedId` — crashes for any user with unequipped gear
- [x] **`ItemsRequestHandler.java`** — `lockItems` / `unlockItems`: no null check on items returned by `getItemsById` — NPE for any stale or missing item ID
- [x] **`HeroesRequestHandler.java`** — `unequipItems`: no null check on items returned by `getItemsById` — NPE for stale IDs
- [x] **`HeroesRequestHandler.java`** — `equipItemsOnHero`: no null check on items returned by `getItemById` — NPE for stale IDs
- [x] **`subprocess.js`** — Java binary path not quoted when spawning with `shell: true` — optimizer never launches if `JAVA_HOME` contains spaces (e.g. `C:\Program Files\...`)
- [x] **`subprocess.js`** — `callback()` never called if backend process never prints `BACKEND_PORT:XXXX` — app hangs silently with no error message
- [x] **`HeroDb.java`** — `addHeroes` never loads skills from `baseStatsDb` (unlike `setHeroes`) — newly added heroes always show s1=s2=s3=0 damage scores until save/reload cycle
- [x] **`OptimizationRequestHandler.java`** — `optimizationDbs` is an unsynchronized `LinkedHashMap` accessed from multiple HTTP handler threads — concurrent requests can corrupt it
- [x] **`OptimizationRequestHandler.java`** — `Main.interrupt` is a shared flag — cancelling one of two parallel runs also kills the other
- [x] **`OptimizationRequestHandler.java`** — GPU post-processing lambda only decrements `executionCounter` in the happy path, not in `catch` — exception in any lambda deadlocks the GPU loop
- [x] **`RequestHandler.java`** — `Content-Type` header is set after `sendResponseHeaders()` — the header is never actually sent to the client on any response
- [x] **`StatCalculator.java`** — Back-calculation uses `sets[2] > 1` but forward calculation uses `sets[2] > 3` — wrong base stat% displayed for builds with exactly 2 attack-set pieces
- [x] **`priorityFilter.js`** — `estimatePriorityStats`: the ring ATK `accStatContrib` call was missing the `'AttackPercent'` arg, shifting every argument by one so `flatSubRoll` was `undefined` — produced `NaN` for the ATK priority estimate, which threw "The specified value 'NaN' cannot be parsed" when assigned to the `atkPriorityHint` number input on hero double-click. Ring HP/DEF calls were unaffected (correct 7 args)
- [x] **`priorityFilter.js`** — `estimatePriorityStats`: SPD return was the only stat that added its accessory-main term (`mainSpd`) without multiplying by priority (all others use `mainX * pX`). With a Boots filter allowing a Speed main, `mainSpd` (`45/6`) leaked into `est` but not the zero-priority baseline `est0`, showing a phantom `+8` SPD delta even at 0 priority. Fixed to `mainSpd * pSpd`
- [x] **`rtaStats.js`** — `SET_NAMES` was missing `set_might` (Fervor) and `set_weak` (Weakening) — only 22 of E7's 24 sets. Any epic7rtastats combo containing Fervor/Weakening fell through to the raw `set_code`, so the Build Planner showed `set_might`/`set_weak` and emitted `set_mightSet`/`set_weakSet` keys that match no Target Sets checkbox — **Apply silently did nothing** for those sets. `stoveRta.js` and `communityBuilds.js` already mapped both. Fixed by adding `set_might: 'Fervor'`, `set_weak: 'Weakening'`
- [x] **`rtaStats.js`** — `FOUR_PIECE_SET_CODES` omitted `set_weak` — Weakening is a 4-piece set (treated as 4-piece in `heroesGrid.js` and `communityBuilds.js`), so in `getSetBreakdown` a Weakening build's `set_weak` was pushed into `twoCodes` instead of becoming the primary `fourCode` — wrong combo grouping, wrong usage split, wrong `setKeys`. Fixed by adding `set_weak`
- [x] **`Code.js` (Apps Script Hero Analyzer)** — `_fetchRawBuilds` retry backoff used `Math.pow(0.5, attempt)`, so delays _shrank_ (1s→0.5s→0.25s) instead of the intended "1s, 2s, 4s" — retries hammered the server faster on each failure. Fixed to `Math.pow(2, attempt)`
- [x] **`Code.js` (Apps Script Hero Analyzer)** — Speed-bracket conditional-formatting rules used truncated label strings (`"Bruiser/DPS"`, `"Midrange"`, `"Fast Cleave"`, …) but `_getSpeedBracket` writes the full strings (`"Bruiser/Heavy DPS"`, `"Midrange (Inc. Bulky Support/DPS)"`, `"Anti Cleave/Fast Cleave Setup"`, …). `whenTextEqualTo` is exact, so 6 of 7 brackets never colored. Fixed the 6 rule strings to match the function outputs
- [x] **`itemAugmenter.js`** — `augmentReforgeStats` wrote `subStat.reforgedValue` (and `main.reforgedValue`) into the zero-initialized `reforgedStats` even when `undefined`. A modded substat with "use substat mods" off has no `reforgedValue`, so it overwrote the 0 with `undefined`, and `htmlGenerator.rateBaseScore` summing those fields produced a `NaN` reforged gear score (e.g. boots `Score 53 (53) ➤ 65 (NaN)`). Fixed with `?? subStat.value` / `?? item.main.value` fallback so `reforgedStats` never holds undefined (defense-in-depth)
- [x] **`modificationFilter.js`** — ROOT CAUSE of the above: `getModsByIds` set `item.alreadyPredictedReforge = true` unconditionally, _before_ the no-mod (`mods[i] == null`) check. For no-mod slots that flag made `getItemReforgedStats` (reforge.js) early-return and skip `applyReforgeValues`, so reforgeable substats (e.g. the level-85 boots) never got a `reforgedValue`. Moved the flag to fire only when a mod is actually applied, so no-mod preview items get their real reforged stats computed (the reforged score now reflects the actual reforge boost, not just the current value)
- [x] **`priorityFilter.js`** — (fix C) The per-slot priority cut's substat-mods "keep originals" net (`applyPriorityFilters` → `cutBucket`) filtered on `item.upgradeable === 0`. At that pre-`apply()` point `upgradeable` still carries `itemAugmenter.augmentReforgeStats`' meaning (`0` = fully reforged **level-90** +15, since `isReforgeable` = `level === 85`), **not** modificationFilter's later "is-a-variant" meaning. So when substat mods were ON, the net kept _every_ finished reforged piece unconditionally → for an endgame (mostly level-90) roster the per-slot top-N% slider became a **near no-op** (whole pool passed). Fixed to protect only items that yield no surviving mod variant (`enumerateModCandidates` ∩ the change-B relevance set), so the slider actually cuts again. NOTE: only reachable when a slot filter < 100 (`filterDisabled` skips `cutBucket` when all sliders are 100)
- [x] **`priorityFilter.js`** — (found reviewing fix B, fixed before ship) `computeRelevantStats` (the mod-variant prune set) read per-slot/per-set config rows via `row[t]` directly, but the scorer `_pickTypes` falls back to the legacy 8-**category** key (`row['atk']`) when a row has no per-type keys. A legacy category-keyed `slotPriorityConfig`/`setPriorityConfig` (older persisted/imported data) is scored with real weight by `calculateScore` but was invisible to the relevance test → its mod variants got wrongly pruned. Fixed by resolving each row through `_pickTypes` before testing weight > 0
- [x] **`HeroesRequestHandler.java`** — (mod system deep-dive) `addStatsToBuild` applied a saved build's substat mod **only to `reforgedStats`** (`mod.modifyAugmentedStats(clonedReforgedStats)`), but `StatCalculator.buildStatAccumulatorArr` reads `augmentedStats` when `useReforgeStats == false`. So a non-reforge recalc of a hero with mod-using saved builds (reachable via `clearNullBuilds(..., false)`) silently **dropped the mod's stat contribution** — wrong recomputed build stats. Mods themselves persist fine (`HeroStats.mods` is serialized); this was a stat-application path bug. Fixed to apply the mod to whichever `AugmentedStats` object the accumulator will actually read (reforged on the reforge path, augmented otherwise)
- [x] **`OptimizationRequestHandler.java`** — (mod system deep-dive) `optimizeInternal` computed `final long maxPerms = wSize * hSize * aSize * nSize * rSize * bSize;` where the slot sizes are `int` — so the product is evaluated in **int arithmetic and overflows** (wrong/negative) _before_ widening to `long` for a large mod-expanded pool. That corrupted the GPU-vs-CPU decision (`maxPerms >= 20_000_000`) and result-array sizing. Fixed with `Math.multiplyExact` (overflow → `Long.MAX_VALUE`) plus a hard `SETTING_MAX_PERMUTATIONS` (1e12) backstop that returns the `"ERROR"` contract before any allocation/kernel launch, instead of hanging the Java process. The frontend `warnParams` remains the soft first line
- [x] **`OptimizationRequestHandler.java` / `api.js`** — (mod system deep-dive, dead-code) removed the unused `/optimization/getModItems` endpoint: backend route + `handleGetModItemsRequest` (a `return "[]";` stub) and the frontend `Api.getModItems` wrapper, which was **defined but never called** (mod enumeration is entirely client-side in `modificationFilter.enumerateModCandidates`). `IdRequest` import retained — still used by other routes
- [x] **`heroData.js`** — `getBaseStatsByName`: accesses `status.lv50FiveStarFullyAwakened` without checking if `calculatedStatus` exists — crashes on hero entries missing that field
- [x] **`heroData.js`** — `processHeroSkill`: calls `skillData.options.some()` without checking if `options` is defined — throws for skills with no options
- [x] **`heroesTab.js`** — `removeBuildSubmit` / `editBuildSubmit`: missing null check on `row` — TypeError when no row is selected
- [x] **`heroesTab.js`** — `showBonusStatsWindow`: unknown imprint type silently writes `bonusStats["undefined"] = NaN` — corrupts bonus stats silently
- [x] **`subprocess.js`** — `treekill(child.pid)` called without null-checking `child` — crashes on app close if the backend process never started
- [x] **`artifact.js`** — `Artifact.getStats(name, level)`: no null guard on `allData[name]` — throws TypeError if artifact name is unknown
- [x] **`ItemsRequestHandler.java`** — `augmentItemData` mutates live DB `Item` objects (clears `duplicateId`) as a side effect of a read operation
- [x] **`SystemRequestHandler.java`** — `OptimizationRequestHandler.instance` is null until the first optimization handler is constructed — `setSettings` call on startup NPEs
- [x] **`OptimizationRequestHandler.java`** — `bestDevice.get()` in GPU loop body is an unchecked `Optional.get()` outside any try-catch — `NoSuchElementException` kills the entire optimization run if the device list is empty
- [x] **`api.js`** — `_invalidResultRowsCount` never reset between optimizer runs — accumulates across multiple runs
- [x] **`heroData.js`** — `Settings.getUseLocalCache()` called before `Settings.initialize()` — always returns the default value (false), local cache never used
- [x] **`OptimizationDb.java`** — `sort()` is `synchronized` but `getRows()` is not — can read a partially-sorted array mid-sort
- [x] **`OptimizationDb.java`** — `interrupt()` sets `interrupted = true` with no reset path — state bleeds into next run if instance is reused
- [x] **`HeroDb.java`** — `getBuildsForHero` returns the live internal list — callers can mutate DB state directly
- [x] **`ItemDb.java`** — `replaceItems` recalculates WSS for every item in the DB on every single-item edit — O(n) waste
- [x] **`HeroesRequestHandler.java`** — `clearNullBuilds` calls `getBaseStatsByName` again redundantly (caller already fetched it); would NPE if called from a new context where baseStats is null — **FIXED 2026-06-16**: signature now takes `baseStats`, caller passes its already-fetched value (both call sites), redundant re-fetch removed. JAR rebuilt.
- [x] **`Main.interrupt`** — Non-volatile field written from HTTP thread, read from ForkJoinPool workers — workers may never observe the cancel signal due to CPU cache visibility — **ALREADY FIXED** (verified 2026-06-16): the field is already declared `public static volatile boolean interrupt` in current code; this BUGS.md entry was stale.
- [x] **`OptimizationRequestHandler.java`** — CPU and GPU paths set `maxReached` inconsistently (`MAXIMUM_RESULTS - 1` vs `MAXIMUM_RESULTS`) — GPU path size calculation falls back to `resultsCounter.get()` which can overshoot the array bounds — **FIXED 2026-06-16**: result-size computation replaced with `Math.min(MAXIMUM_RESULTS, resultsCounter.get())`, which is correct for both paths (both only write at indices < MAXIMUM_RESULTS) and can never exceed the array length. JAR rebuilt.

### FSpd / SpdEff optimizer-grid columns — verified DONE 2026-06-16

_(plan: `plan-for-improvements-to-gleaming-sundae.md`)_

Two calculated results-grid columns, fully implemented (frontend + Java sort):

- **Frontend** (`optimizerGrid.js`): `decorateCalcFields` stamps `row.finalSpeed = round(spd/(1-crp))`
  and `row.spdEff = round(spd + eff*w)`; columns `FSpd`/`SpdEff` (after `upg`); both in the heatmap
  `statsToAggregate`; live `Eff wt` box (`#inputSpdEffWeight`, default 0.5) → `refreshCalcInputs()`.
  Mirrored into the multi-hero grid and the hero-library grid.
- **CRP source**: redesigned from the plan's global box to a per-hero `hero.crPush` Bonus stat
  (`getLoadedHeroCrp()` / `_loadedHeroCrp`); the HTML tooltip documents this. Functional intent unchanged.
- **Java sort**: `OptimizationColumn.FINALSPEED`/`SPDEFF`, `GetResultRowsRequest.spdEffWeight`, `Sorter`
  ASC/DESC cases, `OptimizationDb` weighted-sort overload + `lastSortWeight` re-sort; handler passes
  `request.getSpdEffWeight()`. Deployed jar is current (rebuilt 2026-06-16).

No open work.

### Priority Filter Rework — Mod-Potential + Per-Slot Priorities — verified DONE 2026-06-16

_(plan: `you-are-helping-me-shimmying-thacker.md`)_

Implemented beyond the written plan. All deliverables present:

- **A1** shared `enumerateModCandidates(item, hero)` in `modificationFilter.js` (single source of truth;
  `apply()` consumes it). **A2** mod-potential delta in `calculateRankScore` (enhanced with a target-rank
  breakpoint boost). **A3** wired into `applyPriorityFilters(...,hero,enableMods)` with `rankKey`; latent
  keep-originals bug fixed (`_willProduceKeptVariant` + dedupe on `item.id`).
- **B1** Java `OptimizationRequest` fields `slotPriorityConfig`/`setPriorityConfig`/`inputPriorityRankBasis`
  - `HeroDb` GSON round-trip; JS write + `_applySlotPriorityConfig`/`_applySetPriorityConfig` restore.
    Deployed jar contains the fields (rebuilt 2026-06-16).
- **B2** `resolveSlotPriorities` / `resolveEffectivePriorities` (precedence set > slot > global, 9-roll
  budget normalization) + a separate `calculateRankScore`. **B3** legality tables (`_TYPE_LEGAL` /
  dialog `SLOT_PRIORITY_ALLOWED`). **B4** tabbed `editSlotPrioritiesDialog` (+ bonus
  `editSetPrioritiesDialog`) with toolbar buttons. **B5** `inputPriorityRankBasis` select + the
  `★cur→pot` heatmap display.
- **Shared**: `statRolls()` helper; cache correctness via `_modConfigFingerprint` /
  `_slotPriorityFingerprint` / `_setPriorityFingerprint` / `_targetRankFingerprint`, pin-aware keys,
  split `_scoreCache` / `_rankCache`.

Deviation (intentional, documented in the Java POJO): per-slot/per-set weights now also influence build
**ranking** via per-item `priorityScore`, where the plan originally scoped them filtering-only.

Open remainder: **A4 mod-candidate memoization** — a marginal perf micro-opt, intentionally not done;
see `New Improvements.md` for the rationale.

## Undated

### BUG-10 — Necklace slot undefined in drawPreview (modificationFilter.js)

`ModificationFilter.getModsByIds` returned `undefined` for any slot where `mods[i] === null`
even when the base item was in cache. Root cause: null-mod guard ran before `JSON.parse`,
so the base item was never returned.
Fixed by moving `JSON.parse(jsonString)` + `!item` guard before the null-mod check, then
`result.push(item)` (not `undefined`) when `mods[i]` is null.
File: `modificationFilter.js` lines 121–130. JS only, no rebuild.

### BUG-11 — Restored-mode grid stuck at page 1 (pages 2+ blank)

`optimizerGrid.js` restored-data `getRows` passed `_restoredMaximum` (e.g. 563,914) as
`lastRow` to AG Grid, but `_restoredRows` only holds ≤500 rows. AG Grid constructed 1,128
pages; pages 2+ returned empty slices → blank rows.
Fixed line 238: `params.successCallback(slice, _restoredRows.length)` so the grid knows the
accessible total equals the cache size. Stale-results banner already prompts re-run for full results.
Also fixed `OptimizationRequestHandler.java` line 610: `getBestSoFar(100)` → `getBestSoFar(500)`
so cancel snapshots a full page. JAR rebuilt (27s, BUILD SUCCESS).

### Fast-Reject Base Stat Key Fixes (optimizerTab.js)

All four fast-reject functions used `baseStats?.[starKey]?.spd` (nested key lookup for
`lv60SixStarFullyAwakened`) which always returned `undefined → 0`. `baseStats` is a flat
object — the nested key does not exist.

- **`applySpdFastReject`** — `heroBaseSpd = baseStats?.spd ?? 0`. Added `if (!heroBaseSpd) return items` guard. This was the root cause of 0/0 items across all slots when SPD min ≥ 200.
- **`applyAtkFastReject`** — `heroBaseAtk = baseStats?.atk ?? 0`
- **`applyHpFastReject`** — `heroBaseHp = baseStats?.hp ?? 0`
- **`applyDefFastReject`** — `heroBaseDef = baseStats?.def ?? 0`

The ATK/HP/DEF functions had existing `if (!heroBase) return items` guards that caused them
to pass all items silently (no filtering, no crash), masking the bug. SPD had no such guard.

### itemSpd() / itemEquiv() Main Type/Value Fix (optimizerTab.js)

All four per-item max contribution functions (`itemSpd`, `itemAtkEquiv`, `itemHpEquiv`,
`itemDefEquiv`) referenced `s.mainType` and `s.mainValue` which don't exist on item objects.
Fixed to `item.main?.type` and `item.main?.value`. Before this fix, main-stat SPD boots
(e.g. +60 SPD main) were invisible to the per-item pruning logic.

### BUG-2 — applyMustHaveSubstatFilter Optional Chain (optimizerTab.js:4676)

`item.substats.some((s) => s.type === stat)` lacked optional chaining on the forced-slot
branch. An item with `substats === null` (malformed import) would throw an uncaught TypeError
and crash the filter chain. Fixed to `item.substats?.some((s) => s.type === stat) ?? false`.

### Dead Code Removal (optimizerTab.js)

`getSpdValueFromItem` and `computeMaxAchievableSpd` were unused helper functions superseded
by the fast-reject implementation. Removed.

### BUG-1 — GPU Torrent bsHp Sign (REFUTED)

**Files audited:** `GpuOptimizerKernel.java:1130,1233` / `StatCalculator.java:118,247`

The `+` sign in both bsHp formulas is correct. The stat formula applies the Torrent HP malus
as a negative already baked into `hp`. bsHp's purpose is to isolate gear substat contribution
by stripping all non-substat effects; Torrent's malus must be added back (sign-flipped) to
undo it. CPU and GPU are identical in magnitude and sign. No code change needed.

### P2 — Crashes / 0 Results (All Already Fixed)

All 9 items audited — every fix was already applied to the codebase:

- **J3** — `firstSets` null-guard already in place (`request.getInputSetsOne() != null ? ... : Collections.emptyList()`)
- **J4** — `Comparator.nullsLast(Comparator.naturalOrder())` already in the sort call
- **J2** — `getSetsOrElseAll()` already returns `Arrays.asList(Set.values())` when null/empty
- **J1** — `permutations[]` and `setPermutationIndicesPlusOne[]` are already local variables inside `addCalculatedFields()`, not shared instance fields
- **J5** — `buildSetsArr()` already guards `if (item != null && item.set != null)`
- **getSkillValue** — bounds check `s >= targetsArr.length` already present at `StatCalculator.java:300`
- **filterDisabled** — `priorityFilter.js:286–288` already calls `calculateScore` in the disabled path; `item.priority` clamp `Math.max(0, ...)` already at line 112
- **C2** — `calculateReforgeValues` already uses a proper `if / else if` chain
- **C3** — `calculateMaxes` already has `const range = reforgedMax - reforgedMin; substat.potential = range === 0 ? 1 : ...`
- **C4 / M2** — all `plainStatRollsToValue[substat.rolls]` accesses already use `?? 0` fallback

No JAR rebuild needed for this batch.

### Broken Reference Fixes (A–E)

Audited all ~94 claimed changes. Almost everything was already applied from prior work. Two actual changes were needed and made:

- **A.2** — `webpack.config.renderer.dev.dll.babel.js` LoaderOptionsPlugin output path: `'3. DLL'` → `'2. DLL'`
- **B.2** — `package.json` jest `setupFiles`: `"./4. Both/2. Build/scripts/CheckBuildsExist.js"` → `"./4. Both/2. Build/1. Scripts/CheckBuildsExist.js"`

Everything else (A.1, A.3, A.4, B.1, B.3, C.1–C.4, D.1–D.9, E.1) was already correct:

- All webpack Script requires already used `1. Scripts/`
- All renderer entry points, dist paths, and DLL `const dist` already correct
- package.json build scripts already used `1. Scripts/`; jest mocks already `2. Mocks/`; extraFiles already correct
- `files.js` already had `getJarPath()`; `subprocess.js` already used it; `build_backend.ps1` already correct
- All JS imports in inputHandler.js, dialog.js, archetypeScorer.js, and all colorPicker/rollDivisors/flatStatCalibration imports already used numbered folder paths
- `index.tsx` CSS path already correct
- `pom.xml` already had `../1. Java/10. Tests` (folder is `10. Tests`, not `11. Tests`)

### FervorSet / WeakeningSet JAR Rebuild

`Set.java` already had `MIGHT(22, 2, "FervorSet")` and `WEAK(23, 4, "WeakeningSet")` defined.
Ran `build_backend.ps1` — BUILD SUCCESS in 32s. `backend.jar` deployed to
`1. Master/3. Jar/backend.jar` and `2. Class/1. JARs/`. Both sets now compiled into the
running JAR; items using these sets will no longer be silently filtered out.

### ELECTRON_RUN_AS_NODE Fix (webpack.config.renderer.dev.babel.js + package.json)

Both fixes were already applied to the codebase:

- **webpack.config.renderer.dev.babel.js ~line 232:** `const spawnEnv = { ...process.env }; delete spawnEnv.ELECTRON_RUN_AS_NODE;` used in the `spawn()` call for `start-main-dev`.
- **package.json line 36:** `start-main-dev` script is clean — no `ELECTRON_RUN_AS_NODE=` present.

### P8 — Optimization Improvements (Tier 1)

- **#2 — Set pre-pruning Formats 2, 3, 4** — ALREADY DONE. `applySetRequirementPreFilter` fully handles all 5 formats (1–5) with correct per-slot analysis for 4-piece + 2 free, 2-piece + 4 free, and 2+2 + 2 free.
- **#3 — Mod expansion receives pruned pool** — ALREADY CORRECT. `optimizerTab.js:1682–1700`: PriorityFilter runs first, then ModificationFilter receives its output. Comment confirms the intentional order.
- **#4 — GPU Phase 7 skip when no skill limits** — Fixed `GpuOptimizerKernel.java`. Added `@Constant int isSkillLimited` field, computed in both `setKernelValues` blocks (1 if any S1/S2/S3 min > 0 or max < MAX_INT, else 0), and wrapped entire Phase 7 (`getSkillValue` ×3 + limit check) in `if (isSkillLimited != 0)`. JAR rebuilt (20s, BUILD SUCCESS). This saves 3 `getSkillValue` calls per build candidate when no skill limits are configured — the common case.
- **#5 — GPU Phase 6 order before Phase 7** — ALREADY CORRECT. Phase 6 (cheap score/priority sums, lines 1203–1217) is already before Phase 7 (skill damage, lines 1219–1228).
- **#6 — boolArr cache by SetFormat + sets** — ALREADY DONE. `OptimizationRequestHandler.java:1651–1661, 1861`: `BoolArrEntry cachedBoolArrEntry` caches by key `"${setFormat}:${inputSetsOne}:${inputSetsTwo}:${inputSetsThree}"`. Cache hit skips the 191M-entry array rebuild entirely.
- **#7 — Result cap early-exit to GPU** — ALREADY DONE. Lines 1060–1062 check `exit.get()` before dispatching each GPU batch; lines 1128–1131 check it within result collection loop; lines 1208–1212 set `exit.set(true)` when cap is hit.
- **Stray debug log** — Also removed `console.log('SETFORMAT', setFormat)` at `optimizerTab.js:1742`.

### P8 — Optimization Improvements (Tier 2/3/4)

**Tier 2 (#8–#14) — all already done, confirmed this session:**

- **#8 — Score floor** — ALREADY DONE. `priorityFilter.js:274–352` + `inputPriorityScoreFloor` wired in optimizerTab.js; `app.html:2163` tooltip: "Drop items scoring below this % of the slot's top score".
- **#9 — slotModConfig Single Target Pin (UI)** — ALREADY DONE. `dialog.js`: `rulePinStatSelect` dropdown renders per-rule target pin; `pinnedTarget` field overrides keepStats to `[pinnedTarget]` at `dialog.js:2406`.
- **#10 — allowedTargetStats Per-Item — UI** — ALREADY DONE. `dialog.js`: `getModTargetsHtml` renders per-substat target checkboxes; `readAllowedTargets(idx)` saves them; shown with target-toggle in item edit dialog.
- **#11 — item.disableMods Per-Item — UI** — ALREADY DONE. `htmlGenerator.js:328–332` `disableModsDisplay()` renders clickable toggle icon; `OptimizerTab.toggleDisableModsFromIcon` (optimizerTab.js) handles the backend round-trip.
- **#12 — Force Filter AND mode** — ALREADY DONE. `forceFilter.js:72`: `applyForceFilters(params, items, forceNumber, forceAndMode)`; `optimizerTab.js:1666–1667` reads `#forceAndMode` checkbox and passes it through.
- **#13 — Java Per-Slot Pre-Filter (CR/CD/SPD/EFF)** — ALREADY DONE. `OptimizationRequestHandler.java:802–869`: conservative upper-bound pre-reject with `maxCrSet=36`, `maxCdSet=60`, `maxEffSet=60`, `maxSpdSet=0.25*base.spd`.
- **#14 — Mod Variant Cache Incremental** — ALREADY DONE. `modificationFilter.js:383–386`: skips `.clear()` on the LRU map; only inserts changed entries; unchanged entries survive via LRU eviction.

**Tier 3 (#15–#19):**

- **#15 — Stale Results Indicator** — ALREADY DONE. `optimizerTab.js:1331`: `_showStaleResultsBanner('Cached — re-run to update')` on cache load; `_clearStaleResultsBanner()` on fresh run completion.
- **#16 — Archetype Auto-Config** — ALREADY DONE. `optimizerTab.js:983–987`: `archetypeSelect` dropdown + `applyArchetypeBtn` wired to `_applyArchetypeDefaults()`.
- **#17 — Request Fingerprinting (skip identical re-run)** — ALREADY DONE. `optimizerTab.js:3997–4001`: `_buildRequestFingerprint` + `_lastRunFingerprints` Map; skips re-run with `Notifier.info` when fingerprint matches.
- **#18 — Auto-invalidate on gear pool change** — ALREADY DONE. `optimizerTab.js:2936–2940`: `invalidateItemsCache()` calls `_showStaleResultsBanner('⚠ Gear changed — results may be outdated')` when results are on screen.
- **#19 — Archetype Global Preset Templates** — Fixed `optimizerTab.js`. Extracted `_applyArchetypeByName(name)` from `_applyArchetypeDefaults`. Added `_GLOBAL_TEMPLATES` const (DPS Fast Cleave → Top Speed, DPS, Pure Tank, Eff Support → EFF. Tank). `renderFilterPresets` now renders template chips first (dashed border, 75% opacity) with a "Templates" section label, then "My Presets" label when per-hero presets exist. Added `.preset-section-label` and `.preset-chip-template` CSS.

**Tier 4 (#20–#22):**

- **#20 — Gear Score WSS Floor tooltip** — ALREADY DONE. `app.html:2163` `title="Drop items scoring below this % of the slot's top score (0 = disabled)"`.
- **#21 — ForkJoinPool Task Granularity** — ALREADY DONE. `OptimizationRequestHandler.java:1239–1248`: slots sorted by ascending item count; outer 2 as ForkJoinPool task dimensions; inner 4 run within each task.
- **#22 — Partial-Sum Pruning** — DEFERRED. High difficulty due to % stats; CPU path rarely the bottleneck; existing optimizations (#4, #13) cover common cases.

### P10 — Fribbels Hero Library Refactoring

All refactoring items already done; only debug log cleanup was needed this session:

- **MAX_GEAR Refactor** — ALREADY DONE. `computeEqualizedMaxRolls` (equivalent) already in `fribbelsPriorityFilter.js`; no `MAX_GEAR` constant remains in either file.
- **computeBsStats** — ALREADY DONE. `computeBsStats(row, baseStats, sets, artiStats)` already in `fribbelsPriorityFilter.js:85` with artifact + fixed gear subtraction.
- **computeEqualizedMaxRolls formula** — ALREADY DONE. Removed 3 leftover `console.log` calls from `fribbelsPriorityFilter.js:computeEqualizedMaxRolls` (inputs log at ~218, ATK/DEF/HP log at ~286, result log at ~335).
- **Move Pure Calc Functions** — ALREADY DONE. `computeSkillValue`, `computeRowStats`, `computeMedian`, `computeStatSummary` all exported from `fribbelsPriorityFilter.js`. `fribbelsBuildCurrentRow` calls `FribbelsPriorityFilter.computeRowStats`; `fribbelsRenderStatsTbody` calls `FribbelsPriorityFilter.computeStatSummary`. No `fribbelsMedian` or `fribbelsComputeSkillValue` remain.
- **fribbelsGrid.js** — Removed `console.log('[FribbelsGrid] initialized', instance)` at line 252.

### P9 — Gear Analysis Breakdown CSV Export

Fixed `gearAnalysisTab.js` + `app.html`.

- Added `<button id="ga-breakdown-export" style="display:none;">⬇ CSV</button>` in `app.html:6112` next to the breakdown toggle button.
- Added `downloadBreakdownCsv(rows)` in `gearAnalysisTab.js` (after `buildBreakdown`): replicates the slot/combo/counts data build, formats to CSV rows (Slot, Set/Main, #, arch columns), and triggers a Blob download as `gear_analysis_breakdown.csv`.
- Added `csvCell(v)` helper: wraps values containing commas, quotes, or newlines in double-quoted CSV cells.
- Wired click handler in `init()`: export button click calls `downloadBreakdownCsv(filterAndSort())`; breakdown toggle now also shows/hides the export button.

### P7 — Low Bugs

- **BUG-9 — gearAnalysisTab.js string sort** — Fixed `gearAnalysisTab.js:542–548`. Added `localeCompare` branch before raw `<`/`>` comparisons: when `typeof va === 'string' && typeof vb === 'string'`, uses `va.localeCompare(vb)` with sort direction applied. Fixes set/main column sorting for accented characters.
- **Gear Analysis Bug 2 — \_isDpsArmor over-applied** — ALREADY FIXED. `gearScorer.js:377`: `return (arch === 'DPS' || arch === 'DPS (No CC%)') && slot === 'Armor';` already has `slot === 'Armor'` guard.
- **Gear Analysis Bug 3 — modified substat MOD badge** — ALREADY FIXED. `gearAnalysisTab.js:950–952, 972`: `modBadge` with `✦ MOD` already rendered when `sub.modified === true`.
- **Gear Analysis Bug 4 — reforged values not shown as diff** — ALREADY FIXED. `gearAnalysisTab.js:965–970`: `isReforgedChange` branch already renders `${baseVal}→${refVal}` format.
- **L1 — Debug console.log left in production** — Removed all debug logs from:
  - `priorityFilter.js:51` — cache invalidation log
  - `optimizerTab.js:4450–4453` — `[applySpdFastReject]` diagnostic logs (2 lines + comment)
  - `optimizerGrid.js` — 8 logs: localeText, getSelectedRow, selectedNode, getSelectedGearIds, GetResultRowsResponse, 2× Aggregated, Built optimizergrid
  - `multiOptimizerTab.js` — 5 logs: localeText, [MultiOptimizerTab] initialize, REDRAWHEROSELECTOR, Aggregated, GetResultRowsResponse

### P6 — Medium Bugs

- **M1 — Cache key collision** — ALREADY FIXED. `priorityFilter.js:55`: `\`${item.modId ?? item.id}:...\``already uses`?? item.id` fallback.
- **BUG-4 — Request fingerprint uses unstable modIds** — Fixed `optimizerTab.js:3860`. Changed `items.map((i) => i.modId || i.id)` to `items.filter((i) => !i.upgradeable).map((i) => i.id)`. Base items have stable IDs; mod variants' UUIDs regenerate on LRU eviction and broke the dedup check.
- **BUG-5 — selectors.js crashes on non-string set values** — Fixed `selectors.js:275`. Extracted `const toSetKey = (x) => (x ? String(x).replace('Set', '') : x)` and applied it to all four set array maps (`inputSetsOne`, `inputSetsTwo`, `inputSetsThree`, `inputExcludeSet`). Guards against null/numeric values in saved presets.
- **JS2 — api.js empty string response** — ALREADY FIXED. `api.js:22–24` already has `if (response.data === '') { resolve(null); return null; }`.
- **M2 — unreforgeItem rolls validation** — ALREADY FIXED. `reforge.js:824`: `plainStatRollsToValue[substat.rolls] ?? 0` already has `?? 0` fallback.
- **Remove HeroSet** — ALREADY DONE. No `HERO: 'HeroSet'` in `enums.js`, no `set_hero` in `scanner.js` or `itemAugmenter.js`, and `piecesBySetIndex` in `constants.js` has exactly 24 entries matching the 24 sets.

### P5 — High Bugs

- **H2 — targetRangeRatio div-by-zero** — ALREADY FIXED. `statTargetBonus` guards `hasMin = minT > 0` and `hasMax = maxT > 0` before calling `targetRangeRatio` or `targetRatio` — denominator can never be 0 at the call site.
- **archetypeScorer CR cap** — ALREADY FIXED. `archetypeScorer.js:51` has `Math.min(value, 100) / ROLL_DIVISORS.cr`.
- **JS1 — cleanInfinities NaN** — ALREADY FIXED. `optimizerGrid.js:382`: `if (!Number.isFinite(num)) return 0;` — `Number.isFinite(NaN)` is false, so NaN is already handled.
- **BUG-6 — baseStats zero guard in calculateScore** — Fixed `priorityFilter.js:65–67`. Added `const atkBase = baseStats.atk || 1`, `hpBase`, `defBase` locals, then replaced all three division denominators to use them. Prevents Infinity/NaN when a hero's base stat is 0.

### P3 — Wrong Results (All Resolved)

- **WeakeningSet SPD bonus** — `StatCalculator.java` already had all 4 additions: field, init, SPD calc, bsSpd subtraction. Already fixed.
- **C2 — calculateReforgeValues else-if** — `reforge.js` already uses a proper `if / else if` chain. Already fixed.
- **BUG-3 — dmgUpMod /1000** — REFUTED. `selfSpdScaling` values in herodata.json are decimal fractions (0.00075–0.003), not per-mille. `dmgUpMod = 1 + 0.003 * 200 = 1.6` is correct.
- **Mod Variants Crowd Out CR/CD Originals** — Fixed in `priorityFilter.js:370–378`. After top-N% slice, appends `keptOriginals` (upgradeable===0 items whose modId isn't in the top set) when `inputSubstatMods` is true.
- **item.priority Clamped to 0** — Already fixed at `priorityFilter.js:112`: `Math.max(0, Math.round(score))`.
- **BUG-7 — statPreview.js setBefore empty** — Fixed `statPreview.js:141–145`. Both `#setBefore` and `#setAfter` now resolve data source via `before.sets != null` / `after.sets != null`, passing the count array directly when present (HeroStats rows) or reading from `.equipment` items map otherwise. `isAfter` flag set accordingly.
- **Phantom Roll Formula** — Already fixed at `gearScorer.js`: `return totalRolls + (globalThis.HEROIC_PHANTOM_SUBSTAT_ROLLS ?? 1)` which equals `totalRolls + 1`.

### P4 — Security

- **H1 — XSS in htmlGenerator.js onclick** — ALREADY FIXED. `escAttr()` function defined at line 12–14 (`&`, `"`, `'` escaping) and applied to every injected value in `locate()`, `storage()`, `magnify()`, `editItemDisplay()`, `editLockDisplay()`, `disableModsDisplay()`. No change needed.
- **C1 — Insecure Electron window config** — DEFERRED (largest scope item). `nodeIntegration: true` + `contextIsolation: false` present in both dev and prod configs. Full fix requires preload.js + contextBridge across 11 renderer files (fs, path, remote, ipcRenderer, child_process, process.env). Since H1 is already fixed (XSS→RCE vector blocked) and the app only loads `file://` URLs, practical risk is very low. Left in NEED_DONE as-is.

### BUG-8 — SPD Pre-Filter Ignores Non-SpeedSet Bonuses (WITHDRAWN)

`maxSpdSet = 0.25 * base.spd` accounts for SpeedSet only. RevengeSet (+12%),
ReversalSet (+15%), WeakeningSet (+15%) also grant SPD but SpeedSet at 25% is the
highest possible SPD set bonus — so using SpeedSet's rate is already the conservative
maximum. No false-reject possible. Not a bug.
