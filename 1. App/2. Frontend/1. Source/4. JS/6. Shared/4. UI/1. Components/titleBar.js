/* global electron, windowLook */

/*
Draws the app menu's names in the page's title bar. A click opens the native menu under the name:
the main process owns both (5. Dev Only/WindowLook.js).
*/
const TitleBar = {
  initialize: () => {
    const menu = document.getElementById('titleBarMenu');
    windowLook.menus.forEach((label, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'titleBarButton';
      button.textContent = label;
      button.setAttribute('aria-haspopup', 'menu');
      button.addEventListener('click', () => {
        const { left, bottom } = button.getBoundingClientRect();
        electron.ipcRenderer.send('window-menu', { index, x: left, y: bottom });
      });
      menu.append(button);
    });
  },
};

export default TitleBar;
