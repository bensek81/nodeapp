==============================
 css find overflowing elements  
==============================
// Copy paste this into your browser console var docWidth = document.documentElement.offsetWidth;  [].forEach.call(   document.querySelectorAll('*'),   function(el) {     if (el.offsetWidth > docWidth) {       console.log(el);     }   } );
  
==============================
889 at  Tue Oct 12 2021 13:27:34 GMT+0100 (GMT+01:00)
==============================
