==============================
 horizontal scroll fix css  
==============================
var docWidth = document.documentElement.offsetWidth;  [].forEach.call(   document.querySelectorAll('*'),   function(el) {     if (el.offsetWidth > docWidth) {       console.log(el);     }   } );
  
==============================
1509 at  Tue Oct 12 2021 13:28:41 GMT+0100 (GMT+01:00)
==============================
