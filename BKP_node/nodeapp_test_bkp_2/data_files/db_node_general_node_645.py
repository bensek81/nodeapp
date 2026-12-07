==============================
 frameworks  nodejs  node require is not defined  
==============================
app.on('ready', () => {
    mainWindow = new BrowserWindow({
        webPreferences: {
            nodeIntegration: true
        }
    });
});// use import instead
import { createRequire } from 'module';  
==============================
645 at  Thu Oct 14 2021 20:41:36 GMT+0100 (GMT+01:00)
==============================
