// Report-only import-graph check, run from "1. App/" with the roots passed on the command line (the
// code folders and the config files of this folder):
//   yarn lint:deps-graph
// A new code file at the root is added to the script by name: dependency-cruiser expands a pattern at
// the root by listing the whole folder tree first.
// The renderer's packages live in "2. Frontend/1. Source/node_modules" (a second manifest); Node
// resolution reaches it by walking up from each renderer file. "5. Dev Only" files do not, so an
// import of a renderer package from there shows as unresolvable. The one exception is LogControl.js:
// app.html loads it as a raw <script>, so Electron resolves its requires from the renderer tree, and
// the rule below exempts the one package it needs that way.
const RENDERER_REMOTE = '^@electron/remote$';

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'warn',
      comment:
        'A require/import cycle; usually a module that should be split or a leaf that should move.',
      from: {},
      to: { circular: true },
    },
    {
      name: 'no-orphans',
      severity: 'info',
      comment:
        'A module nothing imports and that imports nothing. Entry points are exempt: the webpack entry, the files app.html loads with <script> tags, the build scripts and the webpack configs.',
      from: {
        orphan: true,
        pathNot: [
          '(^|/)[.][^/]+[.](?:js|jsx|mjs|cjs|ts|tsx|mts|cts)$',
          '^5. Dev Only/(LogControl|main[.]dev)[.](?:js|jsx|mjs|cjs|ts|tsx|mts|cts)$',
          '^4. Both/',
          '^2. Frontend/1. Source/4. JS/6. Shared/1. Core/init[.](?:js|jsx|mjs|cjs|ts|tsx|mts|cts)$',
          '^2. Frontend/1. Source/4. JS/7. Gear Analysis Tab/',
        ],
      },
      to: {},
    },
    {
      name: 'not-to-unresolvable',
      severity: 'error',
      comment:
        'An import that resolves to nothing: a typo, a deleted file or an uninstalled package.',
      from: { pathNot: ['^5. Dev Only/LogControl[.](?:js|jsx|mjs|cjs|ts|tsx|mts|cts)$'] },
      to: { couldNotResolve: true },
    },
    {
      name: 'not-to-unresolvable-logcontrol',
      severity: 'error',
      comment:
        'LogControl.js runs from app.html, so "@electron/remote" resolves from "2. Frontend/1. Source/node_modules" at run time (the inner manifest declares it). Anything else it cannot resolve is a defect.',
      from: { path: '^5. Dev Only/LogControl[.](?:js|jsx|mjs|cjs|ts|tsx|mts|cts)$' },
      to: { couldNotResolve: true, pathNot: [RENDERER_REMOTE] },
    },
    {
      name: 'no-non-package-json',
      severity: 'info',
      comment:
        'An import of a package that the nearest package.json does not declare. For a renderer file that is "2. Frontend/1. Source/package.json", so a package only "1. App/package.json" declares shows here; read it as a list of the split between the two manifests, not as defects.',
      from: {},
      // An unresolved import has the type `unknown`; LogControl.js's one allowed case is above.
      to: {
        dependencyTypes: ['npm-no-pkg', 'npm-unknown', 'unknown', 'undetermined'],
        pathNot: RENDERER_REMOTE,
      },
    },
    {
      name: 'no-deprecated-core',
      severity: 'warn',
      comment: 'An import of a Node module that Node has deprecated.',
      from: {},
      to: {
        dependencyTypes: ['core'],
        path: '^(?:punycode|domain|constants|sys|_linklist|_stream_wrap)$',
      },
    },
    {
      name: 'not-to-deprecated',
      severity: 'warn',
      comment: 'An import of an npm package version its author has deprecated.',
      from: {},
      to: { dependencyTypes: ['deprecated'] },
    },
    {
      name: 'no-duplicate-dep-types',
      severity: 'warn',
      comment:
        'An import of a package that package.json lists in more than one section. A type-only import is no second section.',
      from: {},
      to: { moreThanOneDependencyType: true, dependencyTypesNot: ['type-only'] },
    },
  ],
  options: {
    doNotFollow: { path: ['node_modules'] },
    exclude: {
      path: [
        '2. Frontend/1. Source/8. DIST',
        '2. Frontend/1. Source/(main[.]prod|renderer[.]dev)[.]js$',
        '^release/',
      ],
    },
    moduleSystems: ['es6', 'cjs'],
    // Type-only imports count, in TypeScript and in JSDoc comments, so a broken path in one is an
    // error. The JSDoc option makes the TypeScript compiler read the JavaScript files too.
    tsPreCompilationDeps: true,
    detectJSDocImports: true,
    // Sees `process.getBuiltinModule('fs')` as an import of fs.
    detectProcessBuiltinModuleCalls: true,
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default'],
      mainFields: ['module', 'main'],
    },
    reporterOptions: { text: { highlightFocused: true } },
  },
};
