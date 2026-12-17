// SAR Patrol desktop shell (Windows, macOS, Linux).
// Loads the hosted game so updates arrive automatically; falls back to the bundled copy when offline.
// Hardened: no Node.js in the page, sandboxed renderer, navigation locked to the game's own origin,
// all browser permissions denied, external links opened in the system browser only when they are https.
const { app, BrowserWindow, Menu, shell, session } = require('electron');
const path = require('path');
const cfg = require('../app.config.json');

const REMOTE = new URL(cfg.remoteUrl);
const LOCAL_DIR = path.join(__dirname, '..', 'web');

function isAllowed(url) {
  try {
    const u = new URL(url);
    if (u.protocol === 'https:' && u.origin === REMOTE.origin && u.pathname.startsWith(REMOTE.pathname)) return true;
    if (u.protocol === 'file:') return path.normalize(decodeURIComponent(u.pathname)).startsWith(path.normalize(LOCAL_DIR));
    return false;
  } catch { return false; }
}

function openExternalSafely(url) {
  try { const u = new URL(url); if (u.protocol === 'https:') shell.openExternal(u.toString()); } catch { /* ignore */ }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 860, minWidth: 960, minHeight: 600,
    backgroundColor: '#02080c', title: 'SAR Patrol', show: false,
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    webPreferences: {
      contextIsolation: true, sandbox: true, nodeIntegration: false, nodeIntegrationInWorker: false,
      webSecurity: true, allowRunningInsecureContent: false, webviewTag: false,
      backgroundThrottling: false, spellcheck: false
    }
  });
  Menu.setApplicationMenu(null);
  win.once('ready-to-show', () => win.show());
  // new windows never open inside the app
  win.webContents.setWindowOpenHandler(({ url }) => { openExternalSafely(url); return { action: 'deny' }; });
  // the page may only navigate within the game itself (including the ?v= reload used by auto-update)
  win.webContents.on('will-navigate', (e, url) => { if (!isAllowed(url)) { e.preventDefault(); openExternalSafely(url); } });
  win.webContents.on('will-redirect', (e, url) => { if (!isAllowed(url)) e.preventDefault(); });
  win.webContents.on('will-attach-webview', e => e.preventDefault());
  // F11 toggles full screen
  win.webContents.on('before-input-event', (e, input) => { if (input.type === 'keyDown' && input.key === 'F11') win.setFullScreen(!win.isFullScreen()); });

  const local = () => win.loadFile(path.join(LOCAL_DIR, 'index.html'));
  let done = false;
  const timer = setTimeout(() => { if (!done) { done = true; local(); } }, 8000);
  win.loadURL(REMOTE.toString()).then(() => { done = true; clearTimeout(timer); })
    .catch(() => { if (!done) { done = true; clearTimeout(timer); local(); } });
}

app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.whenReady().then(() => {
  // the game needs no camera, microphone, location, notifications, USB, etc.
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(false));
  session.defaultSession.setPermissionCheckHandler(() => false);
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
// one copy of the game at a time
if (!app.requestSingleInstanceLock()) app.quit();
app.on('second-instance', () => { const w = BrowserWindow.getAllWindows()[0]; if (w) { if (w.isMinimized()) w.restore(); w.focus(); } });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
