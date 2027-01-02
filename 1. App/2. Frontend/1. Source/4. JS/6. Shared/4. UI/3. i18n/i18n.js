/* global Files, i18next */

// Attributes of a `data-t` element that hold text a person reads.
const TEXT_ATTRIBUTES = ['title', 'placeholder', 'alt', 'label', 'data-content'];

const oneLine = (text) => text.replaceAll(/\s+/g, ' ').trim();

// The chosen language's texts, looked up by the English text on one line: app.html wraps its texts
// over several lines, and a few keys start or end with a space.
function readTexts() {
  const texts = new Map();
  for (const language of i18next.languages.toReversed()) {
    const bundle = i18next.getResourceBundle(language, 'translation') ?? {};
    for (const [english, translated] of Object.entries(bundle)) {
      if (translated) texts.set(oneLine(english), translated);
    }
  }
  return texts;
}

// Translates one `data-t` element in place. A text with no translation stays English and is returned.
function translateElement(el, texts) {
  const missing = [];
  const lookUp = (english) => {
    const key = oneLine(english);
    if (!key) return undefined;
    if (!texts.has(key)) missing.push(key);
    return texts.get(key);
  };

  const isButton = el.matches('input[type=button], input[type=submit]');
  for (const name of isButton ? [...TEXT_ATTRIBUTES, 'value'] : TEXT_ATTRIBUTES) {
    const translated = lookUp(el.getAttribute(name) ?? '');
    if (translated) el.setAttribute(name, translated);
  }

  // A sentence with markup in it, such as <b>, is one key with the markup included.
  const sentence = el.children.length > 0 ? texts.get(oneLine(el.innerHTML)) : undefined;
  if (sentence) {
    el.replaceChildren(...new DOMParser().parseFromString(sentence, 'text/html').body.childNodes);
    return missing;
  }

  for (const node of el.childNodes) {
    if (node.nodeType !== Node.TEXT_NODE) continue;
    const translated = lookUp(node.data);
    if (translated) node.data = node.data.replace(node.data.trim(), () => translated.trim());
  }
  return missing;
}

// Runs once per page load: a language link in Settings reloads the page, so the texts here are
// always the English ones from app.html.
function translatePage() {
  if (i18next.language === 'en') return;

  const texts = readTexts();
  const missing = [...document.querySelectorAll('[data-t]')].flatMap((el) =>
    translateElement(el, texts),
  );
  Log.debug(
    `[I18n] ${i18next.language}: ${missing.length} page texts have no translation`,
    missing,
  );
}

const I18n = {
  initialize: async () => {
    const localesPath = Files.getLocalesPath();
    const locales = ['en', 'zh', 'ko', 'zh-TW', 'fr', 'ja', 'ru'];
    for (const locale of locales) {
      globalThis.require(Files.path(localesPath + '/' + locale + '/gridlocale.js'));
    }

    await globalThis.i18next
      .use(globalThis.i18nextHttpBackend)
      .use(globalThis.i18nextBrowserLanguageDetector)
      .init({
        debug: false,
        preload: ['en', 'zh', 'zh-TW', 'fr', 'ko', 'ja', 'ru', 'dev'],
        detection: {
          // The last choice, else the computer's language. A page opened from a file keeps no
          // cookies, so the choice is remembered in localStorage.
          order: ['localStorage', 'navigator'],
          lookupLocalStorage: 'i18nextLng',
          caches: ['localStorage'],
        },
        saveMissing: true,
        saveMissingTo: 'current',
        fallbackLng: false,
        keySeparator: false,
        nsSeparator: false,
        pluralSeparator: false,
        contextSeparator: false,
        backend: {
          loadPath: Files.path(Files.getLocalesPath() + '/{{lng}}/{{ns}}.json'),
          addPath: Files.path(Files.getLocalesPath() + '/{{lng}}/{{ns}}.missing.json'),
        },
      });

    translatePage();
  },
};

export default I18n;
