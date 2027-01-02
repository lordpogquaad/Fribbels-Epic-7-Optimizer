import tinygradient from 'tinygradient';

/* global DarkMode, Settings */

/*

default
bg = #212529
text = #e2e2e2
accent = #F84C48
textbox/button #2D3136

text #e2e2e2
red f84c48
neutral 212529
green  00be9b


*/

function LightenDarkenColor(col, amt) {
  const usePound = col.startsWith('#');
  const str = usePound ? col.slice(1) : col;

  const num = Number.parseInt(str, 16);

  let r = Math.floor(num / 65536) + amt;

  if (r > 255) r = 255;
  else if (r < 0) r = 0;

  let b = (Math.floor(num / 256) % 256) + amt;

  if (b > 255) b = 255;
  else if (b < 0) b = 0;

  let g = (num % 256) + amt;

  if (g > 255) g = 255;
  else if (g < 0) g = 0;

  // padStart keeps 6 hex digits — small results (near-zero channels) would
  // otherwise drop leading zeros and produce a malformed color.
  const hex = (g + b * 256 + r * 65536).toString(16).padStart(6, '0');
  return (usePound ? '#' : '') + hex;
}

const myColors = {
  bad: '#5A1A06',
  neutral: '#343127',
  good: '#38821F',
};
globalThis.myColors = myColors;

const userGradient = {
  gradient: tinygradient([
    { color: myColors.bad, pos: 0 }, // red
    { color: myColors.neutral, pos: 0.5 },
    { color: myColors.good, pos: 1 }, // green
  ]),
};

const darkUserGradient = {
  gradient: tinygradient(myColors.good, myColors.neutral),
};
globalThis.darkUserGradient = darkUserGradient;

// Rebuild the red→neutral→green grid-score gradient from the current myColors.
function _rebuildUserGradient() {
  userGradient.gradient = tinygradient([
    { color: myColors.bad, pos: 0 }, // red
    { color: myColors.neutral, pos: 0.5 },
    { color: myColors.good, pos: 1 }, // green
  ]);
}

// Redraw every grid that shows gradient-colored cells (skips any not yet built).
function _redrawGrids() {
  globalThis.itemsGrid?.gridOptions?.api?.redrawRows();
  globalThis.buildsGrid?.gridOptions?.api?.redrawRows();
  globalThis.optimizerGrid?.gridOptions?.api?.redrawRows();
}

// The picked page colors, in a sheet that comes after the theme stylesheets. They are made for the
// dark theme, so light mode switches the sheet off.
const pickedSheet = new CSSStyleSheet();
pickedSheet.insertRule(':root {}');
document.adoptedStyleSheets.push(pickedSheet);
const pickedColors = pickedSheet.cssRules[0].style;

function setColor(name, value) {
  pickedColors.setProperty(name, value);
  DarkMode.paintWindow();
}

const ColorPicker = {
  setDark: (dark) => {
    pickedSheet.disabled = !dark;
  },
  redraw: () => {
    _rebuildUserGradient();
    _redrawGrids();
  },
  loadColorSettings: (settings) => {
    if (settings.settingBackgroundColor) {
      setColor('--bg-color', settings.settingBackgroundColor);
      document.getElementById('backgroundColorPicker').value = settings.settingBackgroundColor;
    }
    if (settings.settingTextColorPicker) {
      setColor('--font-color', settings.settingTextColorPicker);
      setColor('--inactive-color', `${settings.settingTextColorPicker}3f`);
      document.getElementById('textColorPicker').value = settings.settingTextColorPicker;
    }
    if (settings.settingAccentColorPicker) {
      setColor('--accent-color', settings.settingAccentColorPicker);
      setColor('--outline-color', `${settings.settingAccentColorPicker}60`);
      document.getElementById('accentColorPicker').value = settings.settingAccentColorPicker;
    }
    if (settings.settingInputColorPicker) {
      setColor('--input-color', settings.settingInputColorPicker);
      setColor('--btn-color', settings.settingInputColorPicker);
      document.getElementById('inputColorPicker').value = settings.settingInputColorPicker;
    }
    if (settings.settingGridTextColorPicker) {
      setColor('--grid-font-color', settings.settingGridTextColorPicker);
      document.getElementById('gridTextColorPicker').value = settings.settingGridTextColorPicker;
    }
    if (settings.settingRedColorPicker) {
      document.getElementById('redColorPicker').value = settings.settingRedColorPicker;
      myColors.bad = settings.settingRedColorPicker;

      ColorPicker.redraw();
    }
    if (settings.settingNeutralColorPicker) {
      myColors.neutral = settings.settingNeutralColorPicker;
      document.getElementById('neutralColorPicker').value = settings.settingNeutralColorPicker;

      ColorPicker.redraw();
    }
    if (settings.settingGreenColorPicker) {
      setColor('--accent-green', settings.settingGreenColorPicker);
      myColors.good = settings.settingGreenColorPicker;
      document.getElementById('greenColorPicker').value = settings.settingGreenColorPicker;

      darkUserGradient.gradient = tinygradient(myColors.neutral, myColors.good);

      ColorPicker.redraw();
    }
  },

  initialize: () => {
    const bgColor = document.getElementById('backgroundColorPicker');
    const textColor = document.getElementById('textColorPicker');
    const accentColor = document.getElementById('accentColorPicker');
    const inputColor = document.getElementById('inputColorPicker');
    const gridTextColorPicker = document.getElementById('gridTextColorPicker');
    const redColor = document.getElementById('redColorPicker');
    const neutralColor = document.getElementById('neutralColorPicker');
    const greenColor = document.getElementById('greenColorPicker');

    const settingsToChange = [
      'backgroundColorPicker',
      'textColorPicker',
      'accentColorPicker',
      'inputColorPicker',
      'gridTextColorPicker',
      'redColorPicker',
      'neutralColorPicker',
      'greenColorPicker',
    ];

    settingsToChange.forEach((toChange) => {
      document.getElementById(toChange).addEventListener(
        'change',
        () => {
          Settings.saveSettings();
        },
        false,
      );
    });

    document.getElementById('backgroundColorPickerText').addEventListener(
      'click',
      () => {
        setColor('--bg-color', '#212529');
        document.getElementById('backgroundColorPicker').value = '#212529';
        Settings.saveSettings();
      },
      false,
    );

    document.getElementById('textColorPickerText').addEventListener(
      'click',
      () => {
        setColor('--font-color', '#E2E2E2');
        setColor('--inactive-color', '#E2E2E23f');
        document.getElementById('textColorPicker').value = '#E2E2E2';
        Settings.saveSettings();
      },
      false,
    );

    document.getElementById('accentColorPickerText').addEventListener(
      'click',
      () => {
        setColor('--accent-color', '#F84C48');
        setColor('--outline-color', '#F84C4860');
        document.getElementById('accentColorPicker').value = '#F84C48';
        Settings.saveSettings();
      },
      false,
    );

    document.getElementById('textboxColorPickerText').addEventListener(
      'click',
      () => {
        setColor('--input-color', '#2D3136');
        setColor('--btn-color', '#2D3136');
        document.getElementById('inputColorPicker').value = '#2D3136';
        Settings.saveSettings();
      },
      false,
    );

    document.getElementById('gridTextColorPickerText').addEventListener(
      'click',
      () => {
        setColor('--grid-font-color', '#E2E2E2');
        document.getElementById('gridTextColorPicker').value = '#E2E2E2';
        Settings.saveSettings();
      },
      false,
    );

    document.getElementById('gridRedColorPickerText').addEventListener(
      'click',
      () => {
        document.getElementById('redColorPicker').value = '#5A1A06';
        myColors.bad = '#5A1A06';

        ColorPicker.redraw();
        Settings.saveSettings();
      },
      false,
    );

    document.getElementById('gridNeutralColorPickerText').addEventListener(
      'click',
      () => {
        myColors.neutral = '#343127';
        document.getElementById('neutralColorPicker').value = '#343127';

        ColorPicker.redraw();
        Settings.saveSettings();
      },
      false,
    );

    document.getElementById('gridGreenColorPickerText').addEventListener(
      'click',
      () => {
        setColor('--accent-green', '#00BE9B');
        myColors.good = '#38821F';
        document.getElementById('greenColorPicker').value = '#38821F';

        darkUserGradient.gradient = tinygradient(myColors.neutral, myColors.good);

        ColorPicker.redraw();
        Settings.saveSettings();
      },
      false,
    );

    bgColor.addEventListener(
      'input',
      (ev) => {
        setColor('--bg-color', ev.target.value);
      },
      false,
    );

    textColor.addEventListener(
      'input',
      (ev) => {
        setColor('--font-color', ev.target.value);
        setColor('--inactive-color', `${ev.target.value}3f`);
      },
      false,
    );

    accentColor.addEventListener(
      'input',
      (ev) => {
        setColor('--accent-color', ev.target.value);
        setColor('--outline-color', `${ev.target.value}60`);
      },
      false,
    );

    inputColor.addEventListener(
      'input',
      (ev) => {
        setColor('--input-color', ev.target.value);
        setColor('--btn-color', ev.target.value);
      },
      false,
    );

    gridTextColorPicker.addEventListener(
      'input',
      (ev) => {
        setColor('--grid-font-color', ev.target.value);
      },
      false,
    );

    redColor.addEventListener(
      'change',
      (ev) => {
        myColors.bad = ev.target.value;
        _rebuildUserGradient();
        _redrawGrids();
      },
      false,
    );

    neutralColor.addEventListener(
      'change',
      (ev) => {
        myColors.neutral = ev.target.value;
        _rebuildUserGradient();
        _redrawGrids();
      },
      false,
    );

    greenColor.addEventListener(
      'change',
      (ev) => {
        myColors.good = ev.target.value;
        _rebuildUserGradient();

        darkUserGradient.gradient = tinygradient(
          LightenDarkenColor(myColors.good, 60),
          myColors.good,
        );

        _redrawGrids();
      },
      false,
    );
  },

  getColors: () => {
    return userGradient;
  },

  get2Colors: () => {
    return darkUserGradient;
  },
};

export default ColorPicker;
