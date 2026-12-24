---
name: maven-report-tools
description: How JaCoCo, Enforcer, versions and SpotBugs are wired in the backend pom, and the traps hit. Verified 2026-10-30 on JDK 27.0.1, Maven 3.10.0.
metadata:
  type: reference
---

- All four read JDK 27 class files (JaCoCo 0.8.16, SpotBugs 4.10.5.0 with 0 missing classes/errors). The pom pins them; `mvn.cmd` is the one `1. Master/2. PS1/maven_exe.ps1` picks: the `CLI_MAVEN` folder (machine Maven), else the repo-local copy under `3. Backend/2. Apache Maven/`.
- JaCoCo lives in profile `coverage` only. Surefire `argLine` is `@{argLine}` + the `--add-opens` flags, and the pom defines an empty `<argLine>` property, otherwise `@{argLine}` stays literal without the profile and the test JVM fails to start.
- SpotBugs and versions plugins have no executions (explicit goals only). SpotBugs XML uses single-quoted attributes; its first `SourceLine` in a BugInstance is the class, not the finding line.
- `mvn test` writes `target/` (not `clean`), so it is safe beside the language server; `-Pcoverage` adds `target/jacoco.exec` and `target/site/jacoco/`.
- A PreToolUse hook blocks `python -`/heredoc stdin programs in compound Bash; use a scratch `.mjs`.
- 2026-12-24 (SpotBugs 4.10.5.0): the test sources sit flat in `1. Java/10. Tests` although they declare packages, so a report `sourcepath` (`com/fribbels/...`) resolves under no SrcDir; `lint_spotbugs.ps1` falls back to the file name in that folder.
- 2026-12-24: find-sec-bugs 1.14.0 ran under JDK 27 (0 missing classes, 0 errors in spotbugsXml.xml). To compare two jars, compare CRC and size per entry: the entry times are all fixed, and the tracked backend.jar can lag the Java sources.
