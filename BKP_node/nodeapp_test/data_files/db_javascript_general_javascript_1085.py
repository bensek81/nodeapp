==============================
 electron Uncaught ReferenceError: require is not defined at recorder.js:1  
==============================
app.on('ready', () => {     mainWindow = new BrowserWindow({         webPreferences: {             nodeIntegration: true         }     }); });
  
==============================
1085 at  Tue Oct 12 2021 13:27:54 GMT+0100 (GMT+01:00)
==============================
