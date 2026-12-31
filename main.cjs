// Electron main process. The renderer is a static page served from app:// with no Node access.
const { app, BrowserWindow, shell, session, protocol, net } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const RENDERER = path.join(__dirname, 'renderer');
const ALLOWED_EXTERNAL = /^https:\/\//;

// A privileged scheme so ES modules load (Chromium refuses module scripts over file://).
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);

function createWindow() {
  const win = new BrowserWindow({
    width: 980,
    height: 820,
    minWidth: 420,
    title: 'Local LLM Picker',
    backgroundColor: '#F7F3EC',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  // Links (model cards, sources, shubhamnigam.com) open in the default browser, never inside the app.
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (ALLOWED_EXTERNAL.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith('app://')) {
      event.preventDefault();
      if (ALLOWED_EXTERNAL.test(url)) shell.openExternal(url);
    }
  });
  win.loadURL('app://picker/index.html');
}

app.whenReady().then(() => {
  protocol.handle('app', (request) => {
    const { pathname } = new URL(request.url);
    const file = path.normalize(path.join(RENDERER, decodeURIComponent(pathname)));
    if (!file.startsWith(RENDERER + path.sep)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(file).toString());
  });
  // Offline app: the renderer may only load its own files.
  session.defaultSession.webRequest.onBeforeRequest((details, cb) => {
    const u = details.url;
    cb({ cancel: !(u.startsWith('app://') || u.startsWith('file://') || u.startsWith('devtools://')) });
  });
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
