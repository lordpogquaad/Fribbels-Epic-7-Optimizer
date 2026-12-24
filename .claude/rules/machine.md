# Machine rules for this repo

Where this repo's tools live on Marcus's Windows machine. The global `rules/machine.md` owns the
machine-wide paths (Node, Git, Python, the config dir) and how to update them; this file holds only
what is specific to this repo. Paths as last derived on 2026-12-22: re-run the last column before
relying on one for anything version-sensitive.

| What                | Where                                                                                                                                                                                                                                      | Re-derive with                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| Repo root           | `F:/Epic Seven Screenshots Only/New folder/Gear simulator files/Fribbels-Epic-7-Optimizer`                                                                                                                                                 | `$env:PROJ_OPTIMIZER` (user variable); `git rev-parse --show-toplevel`        |
| JDK for the backend | The `JAVA_HOME` machine variable; without it (or with a missing folder), `C:/Program Files/Java/latest/jdk-27`, a junction the installer repoints. `java_home.ps1` (the backend scripts), `.vscode/tasks.json` and `start-dev.bat` read it | `$env:JAVA_HOME`; `1. App/1. Master/2. PS1/java_home.ps1`                     |
| Node and npm global | `start-dev.bat` puts the `CLI_NODE` folder (holds `node.exe`) and the `CLI_NPM` folder (npm global bin) on PATH; without them it uses `C:/Users/Marcus/.CLI/Node` and `C:/Users/Marcus/.CLI/Npm`, junctions to the real folders            | `$env:CLI_NODE`, `$env:CLI_NPM`; `1. App/1. Master/1. BAT/start-dev.bat`      |
| Maven               | `C:/Users/Marcus/.CLI/Maven/bin/mvn.cmd`, the `CLI_MAVEN` user variable's folder; without it, a repo-local copy `build_backend.ps1` downloads into `1. App/3. Backend/2. Apache Maven/`                                                    | `$env:CLI_MAVEN`; `1. App/1. Master/2. PS1/maven_exe.ps1`; `where.exe mvn`    |
| Maven repository    | `E:/Cache/Maven`, set by `localRepository` in `~/.m2/settings.xml` (`${env.CLI_CACHE}\Maven`)                                                                                                                                              | `mvn -q -N help:evaluate -Dexpression=settings.localRepository -DforceStdout` |
| Yarn                | Launcher in the npm global folder (`CLI_NPM`); `packageManager` in `1. App/package.json` pins it                                                                                                                                           | `where.exe yarn`; that key                                                    |
| Scanner capture     | Npcap at `C:/Windows/System32/Npcap`, plus `scapy` in the global Python                                                                                                                                                                    | `ls -d` on the path; `python -m pip show scapy`                               |
| Python lint         | `ruff`, in the global Python, config `ruff.toml` at the repo root                                                                                                                                                                          | `python -m ruff --version`                                                    |
| Runtime log         | `1. App/5. Dev Only/logs/latest.log`, plus rotations                                                                                                                                                                                       | project memory `runtime-log-file`                                             |

## VS Code profile

This repo opens through `F:/VSCode-Data/Workspace/Poge7optimizer.code-workspace`, in the **Poge7optimizer**
profile, folder `4f1684d1` under `F:/VSCode-Data/data/User/profiles/`. The Claude profile, `52b40dcd`, is a
different profile with its own settings and enabled extensions: never read it as this repo's. Where each
setting and extension list lives, and how apply-to-all settings override a profile, is machine-wide
(global `rules/machine.md` → "VS Code settings and extensions", with `<id>` = `4f1684d1`).

Extensions are on or off per profile, not per repo. This repo's `.vscode/` (tracked) holds
`settings.json`, `launch.json`, `tasks.json`, `jdt.prefs` and `extensions.json`, a recommendation list
that turns nothing on or off.

## Traps on this machine

- This machine has no OpenCL, so GPU kernels cannot run here and every search uses the CPU loop. A
  GPU change is never verified by a local run.
- VS Code's Java language server builds into the same `target/` as Maven, so with VS Code open
  `mvn test` can print "Nothing to compile" and test the language server's classes. Claude's
  jdtls (the project-scoped `jdtls-lsp` plugin, started by `jdtls.cmd` in the npm global folder, `CLI_NPM`)
  runs with autobuild off so it never writes there; before it did, the two servers locked each
  other's class files (2026-11-20). To prove a change compiles under javac without `clean`, compile
  to a scratch folder (project memory `java-build`).
- VS Code's language server's classes also shift SpotBugs counts (430 against 427 on the same source,
  2026-10-31): compare a count only straight after `mvn clean test`; `touch` does not force a
  recompile.
- Run one `mvn` at a time: concurrent runs collide in `target/`.
- `mvn` resolves in PowerShell and cmd through `C:/Users/Marcus/.CLI/Bin/mvn.cmd`, a forwarder to the
  machine Maven; Git Bash (the Bash tool) finds only `mvn.cmd`, so type the extension there. The repo
  scripts still call it by path (`maven_exe.ps1`) and set `JAVA_HOME` themselves.
- Maven plugins and JaCoCo-style agents must support the JDK above, which is newer than many tools
  test against: run a new one once under that JDK before relying on it.
