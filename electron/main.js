// SAR Patrol desktop shell (Windows, macOS, Linux).
// Loads the hosted game so updates arrive automatically; falls back to the bundled copy when offline.
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
const cfg = require('../app.config.json');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 860, minWidth: 960, minHeight: 600,
    backgroundColor: '#02080c', title: 'SAR Patrol', show: false,
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true, backgroundThrottling: false }
  });
  Menu.setApplicationMenu(null);
  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  // F11 toggles full screen
  win.webContents.on('before-input-event', (e, input) => { if (input.type === 'keyDown' && input.key === 'F11') win.setFullScreen(!win.isFullScreen()); });
  const local = () => win.loadFile(path.join(__dirname, '..', 'web', 'index.html'));
  let done = false;
  const timer = setTimeout(() => { if (!done) { done = true; local(); } }, 8000);
  win.loadURL(cfg.remoteUrl).then(() => { done = true; clearTimeout(timer); })
    .catch(() => { if (!done) { done = true; clearTimeout(timer); local(); } });
}

app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
