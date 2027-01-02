# Review instructions

A desktop gear optimizer for the game Epic Seven: an Electron app with a jQuery renderer, a Java backend
that does the search, and a Python scanner. Every path below is under `1. App/`.

## What Important means here

Reserve Important for:

- a wrong number: a stat, a set bonus, a multiplier, a reforge value or a score that differs from the
  game, or a filter that drops a valid build;
- damage rules that no longer agree. They exist three times and change together: `StatCalculator.java`,
  the two kernels in `com/fribbels/gpu/` and `fribbelsPriorityFilter.js`;
- loss of the user's saved gear, heroes or builds, or a save an older file no longer loads from;
- text from a scan, an imported file or a typed field that reaches `.html()` or `innerHTML` unescaped.
  The renderer has Node access, so this can run programs;
- a search, a scan or the Java process that never ends or cannot be cancelled.

Everything else is a Nit at most.

## Cap the nits

Report at most five Nits. If there are more, give the count in the summary.

## Do not report

- what `yarn lint`, `yarn typecheck` or the formatter already fails on;
- build output: `2. Frontend/1. Source/8. DIST/`, `1. HTML/assets/`, `main.prod.js`, `renderer.dev.js`,
  and `1. Master/3. Jar/backend.jar`;
- stylesheets and scripts copied from other projects, and `yarn.lock`;
- the same Java file twice. The numbered folders in `3. Backend/1. Source/1. Java/` are links to
  `com/fribbels/`;
- Node access in the renderer and the missing npm lockfile: both are known.

## Always check

- a new text on the screen is an `i18next` key, in every `translation.json` except `dev`;
- a changed Java request or response still matches the fields the renderer sends and reads;
- code that runs once per gear combination allocates nothing;
- the GPU kernels use only primitives and arrays.

## Evidence

Name the file and line for every claim about behavior, and the gear, hero or input that goes wrong. For a
game number, name its source. Do not infer it from a name or a comment.
