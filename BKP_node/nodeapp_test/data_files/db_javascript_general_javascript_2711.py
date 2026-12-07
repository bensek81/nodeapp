==============================
 javascript to help find overflow elements  
==============================
var docWidth = document.documentElement.offsetWidth;  [].forEach.call(   document.querySelectorAll('*'),   function(el) {     if (el.offsetWidth > docWidth) {       console.log(el);     }   } );
  
==============================
2711 at  Tue Oct 12 2021 13:30:44 GMT+0100 (GMT+01:00)
==============================
