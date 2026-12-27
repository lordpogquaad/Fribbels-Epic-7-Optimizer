# Plan: accept, commit and record the kept ESLint process (task #14)

## Context

Marcus approved keeping ESLint loaded in the scan helper ("yes keep eslint loaded in the scan helper",
2026-12-26 12:18) so the strict pass of `diag_scan` no longer starts ESLint, the strict config and
TypeScript for every scan. An `opus-worker` built it, a `code-reviewer` found four correctness
defects in `eslint-strict-worker.mjs` and has now fixed them in the repo, each with a test that was
red first. Nothing is committed. Work repo: `F:/VSCode-Data/.claude` (`main`, level with
`origin/main`). Plan mode came on before I could run the acceptance, so this plan is the remaining
work: check the final code first-hand, commit, push, record.

Measured by the builder (median of 3, carried, not yet re-measured by me): strict pass on one small
file 1.40 s kept against 3.41 s run (warm), 4.18 s against 18.42 s from a cold disk.

## What is on disk now (read, not changed by this plan)

- New, `tools/tools/diag-tools/lib/`: `eslint-strict-build.mjs`, `-limits.mjs`, `-worker.mjs`,
  `-server.mjs`, `-server-keeper.mjs`, `-server-pipe.mjs`, `-server-route.mjs`, `server-pipe.mjs`,
  `is-under.mjs`.
- Changed: `eslint-strict-config.mjs`, `eslint-strict-trace.mjs`, `eslint-strict.mjs`,
  `strict-deps.mjs`, `cache-keys.mjs`, three `semgrep-server-*.mjs`, `scan-helper.mjs`,
  `hooks/lib/scan-queue.mjs`.
- Tests, `tools/tools-test/diag-tools/`: four new `lib/eslint-strict-{worker,server,server-route,server-keeper}.test.js`,
  `lib/strict-world.mjs`; changed `lib/eslint-strict.test.js`, `lib/strict-deps.test.js`,
  `lib/semgrep-server-pipe.test.js`, `scan-helper.test.js`.
- Docs: `tools/docs/lint-tools/LINTERS.md`, both `lib/README.md`.
- Agent memory: one new note and one index line each for `opus-worker` and `code-reviewer`.

Stays out of every commit (other lanes): `agents/*.md`, everything hook-wiring, the docs-host files,
`settings.json`, `.markdownlint-cli2.jsonc`, `lint-md.mjs` and its test, the two hook rows inside
`tools/tools/README.md`.

## Steps

1. **Read the diff** of `eslint-strict-worker.mjs`, `eslint-strict-trace.mjs`, `strict-deps.mjs` and the
   new tests against the reviewer's report (sticky `gone` in `ledger`, unfiltered `learn`, the
   `unsupported` refusal, the first-scan check, the `void` removal). A claim I cannot match to code is
   not accepted.
2. **Tests, first-hand**, `node --test --test-reporter=tap` one file per run into scratch logs, with
   `DIAG_SCAN_ESLINT_SERVER` and `DIAG_SCAN_SEMGREP_SERVER` unset: the 19 files run before
   (worker, server, server-route, server-keeper, eslint-strict, strict-deps, cache-keys,
   eslint-strict-config, scan-helper, scan-helper-loop, diag-scan-backends, the four Semgrep server
   files, semgrep, global-givers, import-closure, result-cache). Judge each by its `# fail 0` line.
3. **The reviewer's four probes** (`p2-first-scan`, `p3b-stale-window`, `p8-undone-edit`,
   `p4-unsupported2` in the scratch `eslint-keep-review` folder) against the repo code: kept answer
   equal to a run's, nothing wrong saved.
4. **Scan and format**: `diag_scan --strict` on every changed and new code file (scratch cache
   folder, never the live one); `biome format` on them; `prettier --check` and markdownlint on the
   three docs; `scripts_flags_check`. Any finding on our lines is fixed before the commit.
5. **README row**: put the builder's new text into the `diag-tools/scan-helper.mjs` row of
   `tools/tools/README.md`, and stage that file as a filtered blob through the scratch
   `readme-partial.mjs` (`git hash-object -w` + `git update-index --cacheinfo`), so the two paused
   hook rows stay out. Never `git add` that path.
6. **Commit and push**, index empty first, staged set compared with the intended list, message file
   named for its commit and written in the same command:
   - `feat(diag-scan)`: code, tests, docs, README blob;
   - `chore(agent-memory)`: the two notes and index lines.
7. **Folder census**: `npm --prefix "F:/VSCode-Data/.claude" run folders:census:report`, commit, push.
8. **Ledger** through `ledger-close.mjs` (the ledger is over 1 MB, so never Edit): the build with its
   evidence; the four review findings as fixed; close the "keep ESLint loaded" row; amend the
   "`debug` → `latest`" row with the proven cause; file what is open (below). Then
   `prettier --check`, `ledger:open:write`, `ledger:citations`, commit, push.
9. **Advisor call**, then the report with a before/after table, every number labelled measured-by-me
   or carried.

## Filed as open, not built in this plan

- Two guards with no test (keeper `offer` when closed; the rules part of the trace's stack test).
- A strict config that does something untraceable at load leaves a kept process that refuses every
  scan until it idles out: memory only, never a wrong answer; no active repo does it.
- Not proven: an outside kill of the child, the live helper after an edit, timings in the other three repos.
- Reviewer's low notes: `bin` compared as text in the route; `OWN_FILES` in `scan-helper.mjs` shorter
  than the recipe hash; `scan-helper.test.js` red when the shell sets a `DIAG_SCAN_*_SERVER=off`.
- Proposal, needs Marcus's yes: exclude the 36 git-ignored first-level folders in the config repo's
  `jsconfig.json` (`"debug*"`, not `"debug"`), after `typecheck` and the lint lanes show the same file list.

## Verification

Done means: steps 2 to 4 all green by my own runs, both commits on `origin/main`
(`git rev-list --left-right --count origin/main...main` = `0 0`), `git status` showing only the
other lanes' files, the fix list regenerated, and one live check: `npm --prefix "F:/VSCode-Data/.claude" run scan:helper:status`
shows an `eslint process:` line, and a `diag_scan --strict` of one small file carries the note
"the running ESLint process judged 1 file(s)".

## Limits that hold throughout

No delete of anything (scratch folders hold junctions to `node_modules`), no live scan cache
cleared, no `settings.json` edit, no Semgrep account action, no helper or collector stopped by
hand, no `--no-verify`, scoped tests only.
