==============================
 electron quickstart guide  
==============================
const { app, BrowserWindow } = require('electron')  function createWindow () {   const win = new BrowserWindow({     width: 800,     height: 600,     webPreferences: {       nodeIntegration: true     }   })    win.loadFile('index.html')   win.webContents.openDevTools() }  app.whenReady().then(createWindow)  app.on('window-all-closed', () => {   if (process.platform !== 'darwin') {     app.quit()   } })  app.on('activate', () => {   if (BrowserWindow.getAllWindows().length === 0) {     createWindow()   } })
mkdir my-electron-app && cd my-electron-app npm init -y npm i --save-dev electron 
  
==============================
1089 at  Tue Oct 12 2021 13:27:54 GMT+0100 (GMT+01:00)
==============================
