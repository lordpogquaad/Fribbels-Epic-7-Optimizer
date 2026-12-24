// Flat ESLint config (ESLint 10 dropped .eslintrc support).
// Deliberately minimal + vanilla-JS focused: this is a jQuery/Electron app, not React,
// so the old airbnb/erb/React ruleset was removed. Goal: catch real bugs, not style noise
// (Prettier owns formatting). See project memory "modernization 2026".
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  // ---- Ignored paths (ESLint's own ignores; the deprecated .eslintignore file is
  // gone — Prettier uses ../.prettierignore via --ignore-path) ----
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
    '3. Backend/**', // Java backend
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
        ...globals.node,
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
  // Neither is assigned anywhere under `4. JS/`, so both are readonly. Do not also declare
  // them in a file's `/* global */` comment: no-redeclare fires.
  {
    files: ['2. Frontend/1. Source/4. JS/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    languageOptions: {
      globals: {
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

  // ---- Disable all formatting rules Prettier owns (keep last) ----
  prettier,
]);
