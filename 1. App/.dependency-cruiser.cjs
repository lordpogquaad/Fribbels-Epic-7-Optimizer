// Import-graph check run on demand from "1. App/": `yarn lint:deps-graph`. It is not part of any gate;
// a finding of an 'error' rule makes the run exit non-zero.
// The script passes no `--cache`: the flag would override the `cache` option below.
// The roots are passed by the script: the code folders and the config files of this folder.
// A new code file at the root is added to the script by name: dependency-cruiser expands a pattern at
// the root by listing the whole folder tree first.
// The renderer's packages live in "2. Frontend/1. Source/node_modules" (a second manifest); Node
// resolution reaches it by walking up from each renderer file. "5. Dev Only" files do not, so an
// import of a renderer package from there shows as unresolvable. The one exception is LogControl.js:
// app.html loads it as a raw <script>, so Electron resolves its requires from the renderer tree, and
// the rule below exempts the one package it needs that way.
const RENDERER_REMOTE = '^@electron/remote$';

const { hash } = require('node:crypto');
const fs = require('node:fs');

// dependency-cruiser reuses a saved result while the code files are the same; it does not look at
// its own rules, the manifests or the installed packages. Those files name the cache folder here, so
// a change to one starts a new result. Not covered: a deleted file that is not code (a `.json`).
const CACHE_KEY_FILES = [
  '.dependency-cruiser.cjs',
  'package.json',
  '2. Frontend/1. Source/package.json',
  'node_modules/.yarn-state.yml',
  '2. Frontend/1. Source/node_modules/.package-lock.json',
];

function cacheFolder() {
  const contents = CACHE_KEY_FILES.map((file) =>
    fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : 'absent',
  );
  const key = hash('sha256', JSON.stringify(contents)).slice(0, 16);
  return `node_modules/.cache/dependency-cruiser/${key}`;
}

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      comment:
        'A require/import cycle; usually a module that should be split or a leaf that should move.',
      from: {},
      to: { circular: true },
    },
    {
      name: 'no-orphans',
      severity: 'warn',
      comment:
        'A module nothing imports and that imports nothing. Entry points are exempt: the webpack entry, the files app.html loads with <script> tags, the grid texts loaded by path, the build scripts, the webpack configs and the type declarations.',
      from: {
        orphan: true,
        pathNot: [
          '(^|/)[.][^/]+[.](?:js|jsx|mjs|cjs|ts|tsx|mts|cts)$',
          '[.]d[.]ts$',
          '^5[.] Dev Only/(LogControl|main[.]dev)[.]js$',
          '^4[.] Both/',
          '^3[.] Backend/1[.] Source/1[.] Java/10[.] Tests/',
          '^2[.] Frontend/1[.] Source/4[.] JS/6[.] Shared/1[.] Core/init[.]js$',
          '^2[.] Frontend/1[.] Source/4[.] JS/7[.] Gear Analysis Tab/',
          '^2[.] Frontend/1[.] Source/6[.] JSON/3[.] TRANSLATION/locales/[^/]+/gridlocale[.]js$',
        ],
      },
      to: {},
    },
    {
      name: 'not-to-unresolvable',
      severity: 'error',
      comment:
        'An import that resolves to nothing: a typo, a deleted file or an uninstalled package.',
      from: { pathNot: '^5[.] Dev Only/LogControl[.]js$' },
      to: { couldNotResolve: true },
    },
    {
      name: 'not-to-unresolvable-logcontrol',
      severity: 'error',
      comment:
        'LogControl.js runs from app.html, so "@electron/remote" resolves from "2. Frontend/1. Source/node_modules" at run time (the inner manifest declares it). Anything else it cannot resolve is a defect.',
      from: { path: '^5[.] Dev Only/LogControl[.]js$' },
      to: { couldNotResolve: true, pathNot: RENDERER_REMOTE },
    },
    {
      name: 'no-non-package-json',
      severity: 'error',
      comment:
        'An import of a package that the nearest package.json does not declare; for a renderer file that is "2. Frontend/1. Source/package.json". An import that resolves to nothing is the rules above.',
      from: {},
      // The app runs inside electron, which supplies its own module; only "1. App/package.json"
      // declares it, for the build.
      to: {
        dependencyTypes: ['npm-no-pkg', 'npm-unknown', 'undetermined'],
        pathNot: '^node_modules/electron/',
      },
    },
    {
      name: 'no-deprecated-core',
      severity: 'warn',
      comment: 'An import of a Node module that Node has deprecated.',
      from: {},
      to: {
        dependencyTypes: ['core'],
        // Every underscore module is deprecated (DEP0002, DEP0125, DEP0192, DEP0193, DEP0199).
        path: '^(?:punycode|domain|constants|sys|_.+)$',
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
    // Compared by file content, so a checkout or a touched date does not discard it.
    cache: { folder: cacheFolder(), strategy: 'content', compress: true },
    doNotFollow: { path: ['node_modules'] },
    moduleSystems: ['es6', 'cjs'],
    // Type-only imports count, in TypeScript and in JSDoc comments, so a broken path in one is an
    // error. The JSDoc option makes the TypeScript compiler read the JavaScript files too.
    tsPreCompilationDeps: true,
    detectJSDocImports: true,
    // Sees `process.getBuiltinModule('fs')` as an import of fs.
    detectProcessBuiltinModuleCalls: true,
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      // `types` is for a type-only import of a package that ships types alone.
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
      mainFields: ['module', 'main', 'types'],
    },
    reporterOptions: { text: { highlightFocused: true } },
  },
};
