import globals from 'globals';
import tseslint from 'typescript-eslint';
import regexp from 'eslint-plugin-regexp';
import promise from 'eslint-plugin-promise';
import nodePlugin from 'eslint-plugin-n';
import base, { COMMONJS_FILES } from './eslint.config.mjs';

// REPORT-ONLY strict lint: `yarn lint:strict` (the app) and `yarn lint:strict:root` (.claude/ and
// .remarkrc.mjs, run from the repo root). Not part of `yarn lint` or any gate; the gating scripts
// (eslint.config.mjs) are unaffected. Same ignores as the base config; findings are triaged by hand,
// so every rule here may be noisy on a given day.
//
// Layers: the base config, type-aware typescript-eslint rules over JavaScript and TypeScript (type
// info from jsconfig.strict.json for the app and ../jsconfig.json for the root code: allowJs +
// strict, checkJs off), typescript-eslint's `strictTypeChecked` set on TypeScript,
// eslint-plugin-regexp, eslint-plugin-promise, eslint-plugin-n (Node/Electron code only) and a few
// core rules: require-atomic-updates, which the base leaves off, and four the base has too. The
// no-unsafe-* family is left out because untyped JS is `any` everywhere. The base config exempts
// `_`-prefixed unused arguments and (in JavaScript) empty catch blocks; this lane reports both, so it
// shows what the gating lint hides.
// Report-only: the config repo keeps its strict rules at 'warn' and omits --max-warnings, so ESLint
// exits 0. Here the recommended presets ship some 'error' rules, so the export demotes them all.
const jsFiles = ['**/*.{js,jsx,mjs,cjs}'];
const tsFiles = ['**/*.{ts,tsx,mts,cts}'];
const codeFiles = [...jsFiles, ...tsFiles];

// Node/Electron code: eslint-plugin-n fits here. The renderer is a bundled jQuery app that runs in
// a browser-like window; Node resolution rules would only report bundler-resolved imports there.
const electronMainFiles = ['5. Dev Only/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'];
// The repo root's own code, linted from the repo root. No package.json sits there, so
// eslint-plugin-n is told the Node floor (`engines` in "1. App/package.json").
const rootCodeFiles = ['.claude/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}', '.remarkrc.mjs'];
const nodeFiles = [
  ...rootCodeFiles,
  '4. Both/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
  ...electronMainFiles,
  '*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}',
];

const typeAwareRules = {
  '@typescript-eslint/await-thenable': 'warn',
  '@typescript-eslint/no-array-delete': 'warn',
  '@typescript-eslint/no-base-to-string': 'warn',
  '@typescript-eslint/no-deprecated': 'warn',
  '@typescript-eslint/no-floating-promises': 'warn',
  '@typescript-eslint/no-for-in-array': 'warn',
  '@typescript-eslint/no-implied-eval': 'warn',
  '@typescript-eslint/no-meaningless-void-operator': 'warn',
  '@typescript-eslint/no-misused-promises': 'warn',
  '@typescript-eslint/no-misused-spread': 'warn',
  '@typescript-eslint/no-unnecessary-boolean-literal-compare': 'warn',
  '@typescript-eslint/no-unnecessary-condition': 'warn',
  '@typescript-eslint/no-unsafe-unary-minus': 'warn',
  '@typescript-eslint/only-throw-error': 'warn',
  '@typescript-eslint/prefer-promise-reject-errors': 'warn',
  '@typescript-eslint/require-await': 'warn',
  '@typescript-eslint/restrict-comparison-operands': 'warn',
  '@typescript-eslint/restrict-plus-operands': 'warn',
  // Only a promise returned un-awaited where a try, catch or finally would miss its rejection; the
  // rule's default option also reports a harmless `return await`.
  '@typescript-eslint/return-await': ['warn', 'error-handling-correctness-only'],
  // A switch over a typed list of values that misses one and has no default.
  '@typescript-eslint/switch-exhaustiveness-check': [
    'warn',
    { considerDefaultExhaustiveForUnions: true },
  ],
  '@typescript-eslint/unbound-method': 'warn',
};

const layers = [
  ...base,
  {
    files: codeFiles,
    plugins: { '@typescript-eslint': tseslint.plugin },
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        // ../jsconfig.json is the root code's project; strict is its default.
        project: ['./jsconfig.strict.json', '../jsconfig.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: typeAwareRules,
  },
  ...tseslint.configs.strictTypeChecked.map((entry) => ({ ...entry, files: tsFiles })),
  { ...regexp.configs['flat/recommended'], files: codeFiles },
  {
    files: codeFiles,
    rules: {
      'regexp/no-super-linear-move': 'warn',
      'regexp/strict': 'warn',
      // A `$` in replacement text that JavaScript may read as a group.
      'regexp/prefer-escape-replacement-dollar-char': 'warn',
      // Style rewrites, on as warnings. Removing a capturing group renumbers the later ones, so every
      // reader of the match changes with it. use-ignore-case stays off: its
      // rewrite changes how a pattern reads for no gain.
      'regexp/use-ignore-case': 'off',
      'regexp/prefer-w': 'warn',
      'regexp/prefer-d': 'warn',
      'regexp/prefer-range': 'warn',
      'regexp/match-any': 'warn',
      'regexp/no-useless-character-class': 'warn',
      'regexp/no-useless-non-capturing-group': 'warn',
      'regexp/no-useless-lazy': 'warn',
      'regexp/no-unused-capturing-group': 'warn',
      'regexp/prefer-predefined-assertion': 'warn',
    },
  },
  { ...promise.configs['flat/recommended'], files: codeFiles },
  { ...nodePlugin.configs['flat/recommended-module'], files: nodeFiles },
  // These files run on Electron's Node, not the tooling Node that `engines` describes.
  { files: electronMainFiles, settings: { n: { version: '>=24.22.0' } } },
  { files: rootCodeFiles, settings: { n: { version: '>=26.15.0' } } },
  // eslint-plugin-n's module preset above sets every file it covers to ES modules without the
  // CommonJS globals; the CommonJS files get both back.
  {
    files: COMMONJS_FILES,
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
    // `const crypto = require('node:crypto')` takes the name of a Node global on purpose.
    rules: { 'no-redeclare': ['warn', { builtinGlobals: false }] },
  },
  {
    files: nodeFiles,
    rules: {
      // A callback that drops its error, a path joined with `+`, and `new require(…)`.
      'n/handle-callback-err': 'warn',
      'n/no-path-concat': 'warn',
      'n/no-new-require': 'warn',
    },
  },
  {
    // A hook that waits for a child process needs a timeout or a signal, or a stuck child outlives it.
    files: ['.claude/hooks/**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'],
    rules: { 'n/require-child-process-timeout': 'warn' },
  },
  // The main process has no window, so its own `closed` variable clashes with no browser global.
  {
    files: ['5. Dev Only/main.dev.js'],
    languageOptions: { globals: { closed: 'off' } },
  },
  // JavaScript only: in TypeScript the compiler covers undefined names (typescript-eslint turns
  // no-undef off there) and @typescript-eslint/no-unused-vars replaces the core rule.
  {
    files: jsFiles,
    rules: {
      'no-undef': 'warn',
      'no-unused-vars': ['warn', { args: 'after-used', varsIgnorePattern: '^_' }],
    },
  },
  {
    files: tsFiles,
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { args: 'after-used', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    files: codeFiles,
    rules: {
      'no-empty': ['warn', { allowEmptyCatch: false }],
      'array-callback-return': 'warn',
      'no-self-compare': 'warn',
      'no-unmodified-loop-condition': 'warn',
      'no-unreachable-loop': 'warn',
      'require-atomic-updates': 'warn',
      // A promise settled twice.
      'promise/no-multiple-resolved': 'warn',
      // `(res)`/`(ok)` for resolve is a naming style, not a bug.
      'promise/param-names': 'off',
      'promise/catch-or-return': ['warn', { allowThen: true, allowFinally: true }],
      'promise/always-return': ['warn', { ignoreLastCallback: true }],
    },
  },
  {
    // Every inline mask must still match a finding, so a stale `eslint-disable` shows up, and so
    // does an inline config comment that changes nothing.
    linterOptions: { reportUnusedDisableDirectives: 'warn', reportUnusedInlineConfigs: 'warn' },
  },
];

const demoteSetting = (setting) => {
  if (Array.isArray(setting)) return [demoteSetting(setting[0]), ...setting.slice(1)];
  return setting === 'error' || setting === 2 ? 'warn' : setting;
};

// Report-only: no rule may reach 'error' severity.
export default layers.map((entry) =>
  entry.rules
    ? {
        ...entry,
        rules: Object.fromEntries(
          Object.entries(entry.rules).map(([name, setting]) => [name, demoteSetting(setting)]),
        ),
      }
    : entry,
);
