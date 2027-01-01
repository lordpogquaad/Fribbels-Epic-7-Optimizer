// Both ESLint configs read a file Node runs as the module type Node gives it, and know `require` and its
// companions only in the CommonJS ones. The renderer is webpack's, so it is not looked at here.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createRequire } = require('node:module');

const ROOT = path.resolve(__dirname, '../..');
const APP = path.join(ROOT, '1. App');
const { ESLint } = createRequire(path.join(APP, 'package.json'))('eslint');
const COMMONJS_NAMES = ['require', 'module', 'exports', '__dirname', '__filename'];

// No package.json here names a module type, so Node takes a `.js` file with `import` or `export` for a
// module and any other for CommonJS.
function nodeTypeOf(file) {
  if (/\.[cm]js$/.test(file)) return file.endsWith('.cjs') ? 'commonjs' : 'module';
  const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
  return /^(?:import|export)\s/m.test(text) ? 'module' : 'commonjs';
}

const files = execFileSync('git', ['ls-files', '-z', '--', '*.js', '*.mjs', '*.cjs'], {
  cwd: ROOT,
  encoding: 'utf8',
})
  .split('\0')
  .filter((f) => f && !f.startsWith('1. App/2. Frontend/'));

for (const config of ['eslint.config.mjs', 'eslint.strict.config.mjs'])
  test(`${config} reads every file as Node does`, async () => {
    const engine = (cwd) => new ESLint({ cwd, overrideConfigFile: path.join(APP, config) });
    const app = engine(APP);
    const root = engine(ROOT);
    const wrong = [];
    for (const file of files) {
      const eslint = file.startsWith('1. App/') ? app : root;
      const found = await eslint.calculateConfigForFile(path.join(ROOT, file));
      if (!found) continue;
      const wanted = nodeTypeOf(file);
      const { sourceType, globals } = found.languageOptions;
      if (sourceType !== wanted) wrong.push(`${file}: read as ${sourceType}, is ${wanted}`);
      const known = COMMONJS_NAMES.filter((n) => ![undefined, 'off'].includes(globals?.[n]));
      if (known.length !== (wanted === 'commonjs' ? COMMONJS_NAMES.length : 0))
        wrong.push(`${file}: ${wanted}, yet it knows ${known.join(', ') || 'no CommonJS name'}`);
    }
    assert.ok(files.length > 0);
    assert.deepEqual(wrong, []);
  });
