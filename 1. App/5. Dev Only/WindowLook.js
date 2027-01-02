/**
 * How the app's window looks: a title bar in the app's own colors, the theme it opens with, its
 * remembered size, and the right-click menu. Main process only; main.dev.js bundles it.
 *
 * The page saves its theme setting, but loads it seconds after the window exists. So the last theme
 * is also kept in userData/window-look.json, and both the window and the page start from that copy.
 * Electron itself keeps the size, place and maximized state, under the window's `name`.
 *
 * The native menu bar is not drawn beside a hidden title bar. The page draws the menu names
 * (titleBar.js) and asks for the native menu under the one that was clicked; its shortcuts work as before.
 */
const fs = require('node:fs');
const path = require('node:path');

const { app, Menu, nativeTheme } = require('electron');
const contextMenu = require('electron-context-menu').default;

// The page reads it as env(titlebar-area-height): --title-bar-height in style.css.
const TITLE_BAR_HEIGHT = 32;

// Until the page has sent its own: dark mode, --bg-color and --font-color of darktheme.css.
const DEFAULT_LOOK = { dark: true, color: '#1a1a1a', symbolColor: '#e2e2e2' };

const HEX_COLOR = /^#[\da-f]{3,8}$/i;
const isLook = (look) => HEX_COLOR.test(look?.color) && HEX_COLOR.test(look.symbolColor);
const lookFile = () => path.join(app.getPath('userData'), 'window-look.json');

const overlayOf = ({ color, symbolColor }) => ({ color, symbolColor, height: TITLE_BAR_HEIGHT });

let current = DEFAULT_LOOK;

function readLook() {
  try {
    const look = JSON.parse(fs.readFileSync(lookFile(), 'utf8'));
    return isLook(look) ? look : DEFAULT_LOOK;
  } catch {
    return DEFAULT_LOOK; // no file yet
  }
}

/** The BrowserWindow options for the look. Call it after the app is ready. */
function windowOptions() {
  current = readLook();
  nativeTheme.themeSource = current.dark ? 'dark' : 'light';
  return {
    name: 'main',
    windowStatePersistence: true,
    titleBarStyle: 'hidden',
    titleBarOverlay: overlayOf(current),
    backgroundColor: current.color,
  };
}

function setLook(win, { dark, color, symbolColor }) {
  const next = { dark: dark === true, color, symbolColor };
  if (!isLook(next) || JSON.stringify(next) === JSON.stringify(current)) return;
  current = next;
  nativeTheme.themeSource = next.dark ? 'dark' : 'light'; // native menus and dialogs follow it
  win.setTitleBarOverlay(overlayOf(next));
  win.setBackgroundColor(next.color);
  try {
    fs.writeFileSync(lookFile(), JSON.stringify(next));
  } catch (e) {
    console.warn('[main] the window theme was not saved:', e);
  }
}

/** Connects a new window to the page's title bar and theme switch, and gives it a right-click menu. */
function attach(win) {
  // Synchronous on purpose: app.html reads it in its head, before the first paint.
  win.webContents.ipc.on('window-look', (event) => {
    const menus = Menu.getApplicationMenu().items.map((item) => item.label);
    event.returnValue = { dark: current.dark, menus };
  });
  win.webContents.ipc.on('window-theme', (_event, next) => setLook(win, next));
  win.webContents.ipc.on('window-menu', (_event, { index, x, y }) => {
    const submenu = Menu.getApplicationMenu().items[index]?.submenu;
    const zoom = win.webContents.getZoomFactor(); // the page's pixels to the window's
    submenu?.popup({ window: win, x: Math.round(x * zoom), y: Math.round(y * zoom) });
  });

  contextMenu({
    window: win,
    showSearchWithGoogle: false,
    showInspectElement: !app.isPackaged,
  });
}

module.exports = { attach, windowOptions };
