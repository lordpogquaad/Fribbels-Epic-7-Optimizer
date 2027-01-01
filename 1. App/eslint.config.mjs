// Flat ESLint config of the app and of the repo root's own code (ESLint 10 dropped .eslintrc support).
// Vanilla-JS focused: this is a jQuery/Electron app, not React. Goal: catch real bugs, not style
// noise (Prettier owns formatting). The bug rules are the claude-config repo's set. All eight
// JavaScript and TypeScript types are linted. Two runs use this file, each from its own folder, and
// ESLint resolves the patterns below against that folder: `yarn lint:app` in "1. App/", and
// `yarn lint:root` at the repo root (-c "1. App/eslint.config.mjs") on .claude/ and .remarkrc.mjs.
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';

// The files Node loads as CommonJS: `.cjs` and `.cts` always, and the `.js` files below, since neither
// package.json nor the repo root says `"type": "module"`. The two scripts left out are written with
// `import`, which Node detects by itself. The renderer's `.js` is a module that webpack builds.
export const COMMONJS_FILES = [
  '**/*.{cjs,cts}',
  '.claude/**/*.js',
  '4. Both/**/!(CheckNativeDep|CheckPortInUse).js',
  '5. Dev Only/**/*.js',
];

export default defineConfig([
  // ---- Ignored paths (ESLint's own list; Prettier reads ../.gitignore and ../.prettierignore) ----
  globalIgnores([
    '**/node_modules/**',
    '2. Frontend/1. Source/node_modules/**',
    '**/renderer.dev.js', // generated webpack bundle (huge)
    '**/main.prod.js', // generated webpack prod bundle (NOT webpack.config.main.prod.js)
    '**/renderer.prod.js', // generated webpack prod bundle (NOT the config of the same suffix)
    '2. Frontend/1. Source/8. DIST/**', // prod build output
    '2. Frontend/1. Source/1. HTML/assets/**', // build output of 3. ASSETS (yarn copy-assets), no JS to lint
    '2. Frontend/1. Source/3. ASSETS/**', // images and fonts, no JS to lint
    '.mypy_cache/**', // mypy cache, no JS
    'release/**', // electron-builder output
    '3. Backend/2. Apache Maven/**', // a downloaded Maven
    '3. Backend/1. Source/target/**', // Maven build output
    '**/*.min.js',
  ]),

  // ---- JavaScript (renderer + main process + build tooling) ----
  {
    files: ['**/*.{js,jsx,mjs,cjs}'],
    extends: [js.configs.recommended],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        // Without `require`, `module`, `exports`, `__dirname` and `__filename`, which an ES module does
        // not have: no-undef reports them there. The renderer and COMMONJS_FILES get them below.
        ...globals.nodeBuiltin,
        // Do NOT add globals.jquery here: the source files already declare `$`/`jQuery`
        // (and the other app.html globals such as `DarkMode`) via per-file
        // `/* global ... */` comments, and declaring them here too makes no-redeclare
        // fire in every one of those files. Only the two names below are central.
      },
    },
    rules: {
      // no-undef is on: a renderer name defined by an app.html <script> tag or a
      // globalThis assignment must be declared, per file or in the renderer block below.
      'no-undef': 'error',
      'no-unused-vars': [
        'warn',
        { args: 'after-used', argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'no-empty': ['warn', { allowEmptyCatch: true }],
      // On TypeScript the preset's own version of this rule is on.
      'no-unused-expressions': 'error',
      'no-console': 'off',
    },
  },

  // JSX parsing for .jsx only: a .js file holding JSX stays a parse error, as webpack has no JSX
  // loader and would fail on it too.
  {
    files: ['**/*.jsx'],
    languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
  },

  // ---- Renderer globals (4. JS only; main process and build scripts do not get them) ----
  // `Log` is set by `5. Dev Only/LogControl.js`, the first <script> in app.html;
  // `createGridCompat` is set by `globalThis.createGridCompat =` in `6. Shared/1. Core/inputHandler.js`.
  // That line is the only assignment under `4. JS/`, so both are readonly. Do not also declare
  // them in a file's `/* global */` comment: no-redeclare fires. webpack and Electron's Node
  // integration give the renderer `require` and its companions.
  {
    files: ['2. Frontend/1. Source/4. JS/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    languageOptions: {
      globals: {
        ...globals.node,
        Log: 'readonly',
        createGridCompat: 'readonly',
      },
    },
  },

  // ---- TypeScript (minimal, non-type-checked) ----
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },

  // ---- Bug rules, on every file (JavaScript and TypeScript) ----
  {
    rules: {
      eqeqeq: ['error', 'smart'],
      'no-throw-literal': 'error',
      'accessor-pairs': 'error',
      'array-callback-return': 'error',
      'default-case-last': 'error',
      'default-param-last': 'error',
      'func-name-matching': 'error',
      'guard-for-in': 'error',
      'no-caller': 'error',
      'no-constructor-return': 'error',
      'no-eval': 'error',
      'no-extra-bind': 'error',
      'no-implied-eval': 'error',
      'no-iterator': 'error',
      'no-label-var': 'error',
      'no-new-func': 'error',
      'no-new-wrappers': 'error',
      'no-proto': 'error',
      'no-return-assign': 'error',
      'no-self-compare': 'error',
      'no-unmodified-loop-condition': 'error',
      'no-unreachable-loop': 'error',
      'no-useless-call': 'error',
      'no-useless-computed-key': 'error',
      'no-useless-rename': 'error',
      'no-var': 'error',
      radix: 'error',
      'symbol-description': 'error',
    },
  },

  // The two shared constant files are loaded by <script> tags and declare their names with top-level
  // `var`, which makes them globals; `let` and `const` would not.
  {
    files: [
      '2. Frontend/1. Source/4. JS/7. Gear Analysis Tab/constants/archetypeRules.js',
      '2. Frontend/1. Source/4. JS/7. Gear Analysis Tab/constants/epicSevenGearConstant.js',
    ],
    rules: { 'no-var': 'off' },
  },

  // ---- CommonJS, after the blocks above, which make every file a module ----
  {
    files: COMMONJS_FILES,
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },

  // ---- Disable all formatting rules Prettier owns (keep last) ----
  prettier,
]);
