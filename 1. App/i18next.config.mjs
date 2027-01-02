// i18next-cli: which texts of the app a language lacks (`yarn lint:i18n`) and which translations nothing uses any
// more (`yarn lint:i18n:unused`). Both only read. ⚠ Never run `i18next-cli extract`, `sync` or `rename-key` here:
// they write the translation files, and `extract` also deletes every key it believes unused.
//
// A KEY IS THE ENGLISH TEXT ITSELF, so the separators are off, as in `4. JS/6. Shared/4. UI/3. i18n/i18n.js`.
// The tool alone sees only `i18next.t('…')`. The plugin below adds the other ways a text reaches the screen:
//   * an element with `data-t`, in app.html and in the HTML the scripts build: its text is the key, and so are its
//     `placeholder`, `title`, `alt`, `data-content` and a button's `value` (`translateAttributes` in i18n.js)
//   * hero and artifact names, which come from the game data the app last saved (`6. JSON/2. CACHE`, not in git:
//     without those files the names English already has still count)
//   * any string in the scripts that is, letter for letter, a key English has: `t(slot)`, `t(stat.name)` and the like
import { existsSync, globSync, readFileSync } from 'node:fs';
import { defineConfig } from 'i18next-cli';

const SOURCE = '2. Frontend/1. Source';
const SCRIPTS = [`${SOURCE}/4. JS/**/*.js`, `${SOURCE}/5. TS/**/*.ts`];
const LOCALES = `${SOURCE}/6. JSON/3. TRANSLATION/locales`;
const GAME_DATA = ['herodata', 'artifactdata'].map(
  (name) => `${SOURCE}/6. JSON/2. CACHE/cache/${name}.json`,
);
const NS = 'translation';

/** A start tag, its name and attributes. A bare `<` ends the try, so a comparison in a script swallows no tag. */
const TAG = /<(?<tag>[a-z][\w-]*)(?<attributes>(?:[\s/](?:"[^"]*"|'[^']*'|[^'"<>])*)?)>/gi;
const MARK = /\sdata-t(?=[\s/]|$)/i;
const ATTRIBUTE = /\s(?:placeholder|title|alt|data-content)="(?<text>[^"]+)"/gi;
// A button made with `<input>` shows its `value`; on any other element the value is data.
const BUTTON = /\stype="(?:button|submit)"/i;
const VALUE = /\svalue="(?<text>[^"]+)"/gi;

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const oneLine = (text) => text.replaceAll(/\s+/g, ' ').trim();
/** Whether a text is fixed: no part of it is filled in when the app runs. */
const isFixed = (text) => /\p{L}/u.test(text) && !text.includes('${');

/** The texts of the `data-t` elements in `source`, HTML or a script that builds HTML. */
function markedTexts(source) {
  const marked = [...source.matchAll(TAG)].filter((m) => MARK.test(m.groups.attributes));
  return marked.flatMap(({ 0: whole, index, groups }) => {
    const start = index + whole.length;
    const end = source.indexOf(`</${groups.tag}`, start);
    const isButton = groups.tag.toLowerCase() === 'input' && BUTTON.test(groups.attributes);
    const attributes = [ATTRIBUTE, ...(isButton ? [VALUE] : [])].flatMap((pattern) => [
      ...groups.attributes.matchAll(pattern),
    ]);
    return [end < 0 ? '' : source.slice(start, end), ...attributes.map((a) => a.groups.text)];
  });
}

const appTexts = () => {
  const known = new Map(
    Object.keys(readJson(`${LOCALES}/en/${NS}.json`)).map((key) => [oneLine(key), key]),
  );
  const isKey = (text) => known.get(oneLine(text)) === text;
  const found = new Set();
  return {
    name: 'app-texts',
    onVisitNode(node) {
      if (node.type === 'StringLiteral' && isKey(node.value)) found.add(node.value);
      if (node.type === 'TemplateElement' && isKey(node.cooked ?? '')) found.add(node.cooked);
    },
    onEnd(keys) {
      for (const file of globSync([`${SOURCE}/1. HTML/app.html`, ...SCRIPTS])) {
        for (const text of markedTexts(readFileSync(file, 'utf8')).filter(isFixed)) {
          // A text with tags inside is a key only when English has it: what the app reads there is the whole HTML.
          const key = known.get(oneLine(text)) ?? (text.includes('<') ? null : oneLine(text));
          if (key) found.add(key);
        }
      }
      for (const file of GAME_DATA.filter((f) => existsSync(f))) {
        for (const name of Object.keys(readJson(file))) found.add(name);
      }
      for (const key of found) keys.set(`${NS}:${key}`, { key, ns: NS, defaultValue: key });
    },
  };
};

export default defineConfig({
  // `dev` holds one test entry and is no language. en-US is what Windows in English reports, and i18n.js has no
  // fallback language, so a key it lacks shows as the key.
  locales: ['en', 'en-US', 'fr', 'ja', 'ko', 'ru', 'zh', 'zh-TW'],
  extract: {
    input: SCRIPTS,
    output: `${LOCALES}/{{language}}/{{namespace}}.json`,
    functions: ['i18next.t'],
    defaultNS: NS,
    keySeparator: false,
    nsSeparator: false,
    disablePlurals: true,
  },
  // A hero name stays the same in most languages, so a text equal to the English one is no sign of a gap here.
  status: { checkIdentical: 'off' },
  plugins: [appTexts()],
});
