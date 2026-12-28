---
paths:
  - "1. App/3. Backend/1. Source/1. Java/**/*.java"
---

# Java style for the backend

**Fires when:** reading or editing a backend Java file.

The backend compiles at the release the `maven.compiler.release` property in `pom.xml` names, so
every current language feature is available. Use the modern form in new code and in the code an
edit already touches. Converting a whole file or package is its own unit of work, never a side
effect of another change.

## Use

- Pattern matching for `instanceof`, with no separate cast.
- Switch expressions with arrow cases; no fall-through `switch` in new code.
- Text blocks for multi-line strings.
- A `record` for a new immutable value type that only Java code reads.
- `Optional<T>` only as the return type of a lookup that can find nothing. Never as a field or a
  parameter, and never `get()` without a presence check: use `map`, `orElse` or `orElseThrow`.
- Streams for a short transformation of a few steps. Write a loop when the pipeline needs a side
  effect or grows past what reads at a glance.
- `final` on a field that is set once.
- An exception message that names the value that was wrong.

## Leave as they are

- **GPU kernel classes** (`com/fribbels/gpu`). The kernel library translates their bytecode, and it
  accepts only primitives and arrays: no records, streams, lambdas or `Optional` there.
- **The search loop**, meaning any code that runs once per gear combination. Keep plain loops,
  primitive arrays and mutable accumulators there; an allocation per combination costs more than
  the clearer form is worth.
- **Classes Gson reads or writes** (requests, responses, stored models). They stay Lombok classes
  until a test shows the same JSON round-trips through a record.
- **Lombok.** Most of the backend uses it. Do not hand-write what an existing Lombok annotation
  on the class already generates, and do not strip Lombok from a class to make it a record unless
  the unit is that conversion.

A style change here is still a backend change: `build_backend.ps1` must produce a fresh jar
(`.claude/CLAUDE.md` → "Commands"). The damage model has three implementations that change together
(project memory `set-effects-fervor-weakening`), so a rewrite of one for style alone is not safe.
