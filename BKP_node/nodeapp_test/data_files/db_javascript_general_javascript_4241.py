==============================
 remove session storage  
==============================
localStorage.removeItem("key");
sessionStorage.removeItem('key');
window.onunload = function () { 	sessionStorage.removeItem('key'); }
  
==============================
4241 at  Tue Oct 12 2021 13:33:20 GMT+0100 (GMT+01:00)
==============================
