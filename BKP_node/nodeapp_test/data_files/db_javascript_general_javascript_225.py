==============================
 Overflow Debugger  
==============================
var docWidth = document.documentElement.offsetWidth;  [].forEach.call(   document.querySelectorAll('*'),   function(el) {     if (el.offsetWidth > docWidth) {       console.log(el);     }   } );
  
==============================
225 at  Tue Oct 12 2021 13:26:23 GMT+0100 (GMT+01:00)
==============================
