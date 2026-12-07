==============================
 disable mouse right click javascript  
==============================
document.addEventListener('contextmenu', event => event.preventDefault());
document.oncontextmenu = document.body.oncontextmenu = function() {return false;} 
document.addEventListener('contextmenu', event => event.preventDefault()); 
  
==============================
981 at  Tue Oct 12 2021 13:27:44 GMT+0100 (GMT+01:00)
==============================
