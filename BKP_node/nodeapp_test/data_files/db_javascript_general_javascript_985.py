==============================
 disable right click javascript  
==============================
document.addEventListener('contextmenu', event => event.preventDefault());
//Disable mouse right click $("body").on("contextmenu", function(e) {   return false; });
// for disabling right click use this as it is  document.addEventListener('contextmenu', event => event.preventDefault()); event.preventDefault()
document.oncontextmenu = document.body.oncontextmenu = function() {return false;} 
document.addEventListener('contextmenu', event => event.preventDefault());  // &dArr; Test it (fiddle) &dArr;
document.addEventListener('contextmenu', event => event.preventDefault()); 
  
==============================
985 at  Tue Oct 12 2021 13:27:44 GMT+0100 (GMT+01:00)
==============================
