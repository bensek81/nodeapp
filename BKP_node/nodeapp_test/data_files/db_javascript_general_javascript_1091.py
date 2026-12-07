==============================
 electron remove default menu  
==============================
//Remove default menu for every new window electron.app.on('browser-window-created',function(e,window) {       window.setMenu(null); });
win.removeMenu(true)
  
==============================
1091 at  Tue Oct 12 2021 13:27:54 GMT+0100 (GMT+01:00)
==============================
