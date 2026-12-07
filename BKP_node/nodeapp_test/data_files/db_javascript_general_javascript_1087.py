==============================
 electron didn't know require  
==============================
app.on('ready', () => {     mainWindow = new BrowserWindow({         webPreferences: {             nodeIntegration: true         }     }); });
  
==============================
1087 at  Tue Oct 12 2021 13:27:54 GMT+0100 (GMT+01:00)
==============================
