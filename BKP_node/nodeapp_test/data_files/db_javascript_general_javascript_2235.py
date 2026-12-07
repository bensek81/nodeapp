==============================
 javascript disable right click  
==============================
document.addEventListener('contextmenu', event => event.preventDefault());
//Disable mouse right click $("body").on("contextmenu", function(e) {   return false; });
// for disabling right click use this as it is  document.addEventListener('contextmenu', event => event.preventDefault()); event.preventDefault()
document.oncontextmenu = document.body.oncontextmenu = function() {return false;} 
document.addEventListener('contextmenu', event => event.preventDefault());  // &dArr; Test it (fiddle) &dArr;
document.addEventListener('contextmenu', event => event.preventDefault()); 
  
==============================
2235 at  Tue Oct 12 2021 13:29:54 GMT+0100 (GMT+01:00)
==============================
