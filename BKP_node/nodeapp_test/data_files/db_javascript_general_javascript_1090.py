==============================
 electron quit app from renderer  
==============================
// In your renderer process const {ipcRenderer} = require('electron'); const closeApp = document.getElementById('closeApp'); closeApp.addEventListener('click', () => {     ipcRenderer.send('close-me') });  // In your app main process const {ipcMain} = require('electron') ipcMain.on('close-me', (evt, arg) => {   app.quit() })
  
==============================
1090 at  Tue Oct 12 2021 13:27:54 GMT+0100 (GMT+01:00)
==============================
