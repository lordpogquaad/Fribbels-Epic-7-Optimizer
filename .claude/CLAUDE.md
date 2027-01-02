# Pog E7 Optimizer — project instructions

Electron desktop gear optimizer for Epic Seven. jQuery renderer bundled by webpack 5, Java/Maven
optimizer backend shipped as a jar, Python scanner/importer helpers. Fork of Fribbels' optimizer.

Global working preferences apply (`$CLAUDE_CONFIG_DIR/CLAUDE.md`, `$CLAUDE_CONFIG_DIR/rules/`); this file holds only repo-specific facts.

## Layout (numbered folders — quote every path; they contain spaces and dots)

```text
1. App/                       Electron app root — open Claude Code at the REPO root, not here
  package.json                build/tooling manifest — Yarn 4
  1. Master/1. BAT/start-dev.bat        dev launcher
  1. Master/2. PS1/install_frontend.ps1 installs the renderer manifest with npm (the only full install)
  1. Master/2. PS1/build_backend.ps1    Maven build → 1. Master/3. Jar/backend.jar
  2. Frontend/1. Source/      renderer: 1. HTML  2. CSS  3. ASSETS  4. JS  5. TS  6. JSON  7. PY  8. DIST
    package.json              runtime manifest — npm, no lockfile by design
  3. Backend/1. Source/       Java sources + pom.xml
  4. Both/1. Webpack/         webpack configs (base, main.prod, renderer.dev, renderer.prod)
  4. Both/2. Build/1. Scripts/  build, check, report and regen scripts; config-tool.mjs runs a config-repo tool
  5. Dev Only/                main.dev.js, the dev main-process entry
2. Personal/                  gitignored
```

Two manifests, two package managers — why and how: project memory `two-manifests-two-package-managers`.
A PreToolUse hook (`hooks/guard-package-root.mjs`) denies npm package changes in this repo, except in the renderer tree when npm carries both `--ignore-scripts` and `--legacy-peer-deps`, and denies yarn package changes in the renderer tree.

## Commands (run from `1. App/` unless noted)

```text
yarn install            outer deps; postinstall also runs electron-builder install-app-deps
yarn test:hooks         the project hooks' test mirrors in .claude/hooks-test/
yarn lint:claude        lint:yaml and remark:lint, then the frontmatter and wiring audits of .claude/agents and .claude/skills
yarn remark:config      writes the repo-root .remarkrc.mjs (config tool), which the remark extension reads to check .claude agents, rules and skills frontmatter; :check reports drift
yarn remark:lint        applies that .remarkrc.mjs to those files
yarn lint               eslint (eslint.config.mjs), no warnings allowed: lint:app is this folder, lint:root the .claude hooks and skills
yarn lint:strict        report-only strict eslint (eslint.strict.config.mjs) on this folder, lint:strict:root on the .claude code; not a gate
yarn lint:md            markdownlint over the whole repo; only files changed since a clean run are read again
yarn lint:yaml          real YAML parse of every tracked .yml, .yaml and Markdown frontmatter, .github/ left out
yarn lint:prompts       JSON fences and heading order in the agents, skills, rules and this file
yarn lint:spelling      cspell over the Markdown (cspell.config.yaml, repo words in cspell-words.txt); on demand, not a gate
yarn lint:biome         report-only Biome, one line per finding (biome.json at the repo root; the machine's shared biome.exe); not a gate
yarn lint:i18n          i18next-cli: texts each language lacks (i18next.config.mjs); a language name after it lists them; not a gate
yarn lint:i18n:unused   the same tool: English keys no screen uses; never run the tool's extract or sync, they write the files
yarn lint:complexity    report-only: functions over 15 branches and files from 250, counted by jscpd (limits in .jscpd.json); not a gate
yarn lint:py            ruff on the scanner's Python (config ruff.toml at the repo root)
yarn lint:py:types      mypy on the same Python (config mypy.ini at the repo root)
yarn typecheck          tsc7 (TypeScript 7 alias) --noEmit on this folder, then on the repo root (../jsconfig.json); checkJs is off, so JS types are not checked
yarn typecheck:strict:report   report-only: checkJs on, writes .claude/plans/TYPECHECK-REPORT.md
yarn lint:java          report-only PMD, writes target/pmd.xml; each finding is a Problems panel row
yarn lint:spotbugs      report-only SpotBugs, writes target/spotbugsXml.xml; same rows. Both: RC 1 only when Maven cannot run or wrote no new report
yarn coverage:java      JaCoCo through mvn -Pcoverage test; report at target/site/jacoco/index.html; no gate
yarn outdated:java      lists newer Maven dependencies and plugins; updates nothing
yarn scripts:flags      writes .claude/plans/script-flags.json: every script, its steps and --flags (config tool); :check reports drift
yarn scripts:aliases    writes one <script>:<flag> script per boolean flag into package.json from that JSON (config tool); :check reports drift
yarn build              copy-assets + webpack main/renderer prod bundles
yarn dev                hot renderer dev server
yarn package-win        electron-builder NSIS + zip → release/
pwsh -File "1. Master/2. PS1/install_frontend.ps1"   inner (renderer) deps
pwsh -File "1. Master/2. PS1/build_backend.ps1"      backend jar
```

Acceptance gate before claiming a JS/config change works: `yarn lint` → `yarn typecheck` → `yarn build`.
Backend changes: `build_backend.ps1` must produce a fresh `backend.jar`; check the `SUCCESS` line and the jar's timestamp.
Scanner (Python) changes: `yarn lint:py` → `yarn lint:py:types`.

## Windows/session traps

- Open the repo at its root: on Windows `.claude/settings.json` and `settings.local.json` are read from
  the session cwd with no parent fallback.
- `.claude/` is a protected path — its writes always prompt (or hit the auto-mode classifier). Expected.
- Claude Code's shell exports `ELECTRON_RUN_AS_NODE=1`, so `electron --version` / `yarn start` run from the
  Bash tool execute Electron as plain Node (prints the Node version, no window). To probe or launch the
  real app from a tool call, prefix `env -u ELECTRON_RUN_AS_NODE`; otherwise launch from a normal terminal.
- For a runtime question read `1. App/5. Dev Only/logs/latest.log` (and `prev-N.log`) before asking Marcus
  for a console paste; format and greps are in project memory `runtime-log-file`.
- `plansDirectory` in `.claude/settings.json` must stay a project-relative path (`./.claude/plans`): an
  absolute or out-of-root value falls back to the default.
- `node -e` with backslashes and MSYS `/f/...` paths to native binaries are machine-wide traps:
  `$CLAUDE_CONFIG_DIR/rules/shell-escapes.md`.

## Current state

Open work is in `.claude/plans/FIX LIST.md`, finished work in `.claude/plans/LEDGER.md`: one of each for the
whole repo, because work crosses areas. The fix list is grouped by area; the ledger is dated newest first,
each entry tagged with its area (`[Repo]`, `[Backend]`, `[Frontend]`, `[Scanner]`, `[UI]`).
Check the fix list when starting work, and move a finished row to the ledger with its evidence.
Copilot-era files in `.github/` stay until fix-list rows `R23` (audit `.github/_archive/` first) and `R8`
remove them; do not build on them.

This repo is covered by the standing commit + push grant (global `rules/repo-commands.md`, since
2026-11-10): commit verified work and push it to `origin` without asking. Never push to `upstream`.

## Memory

Project memory lives outside this repo, in the folder `autoMemoryDirectory` in `.claude/settings.json` names
(the config dir's `Project-Memory/Fribbels Epic 7 Optimizer/`). Claude Code loads its `MEMORY.md` index as
auto memory; read the relevant body on demand.
