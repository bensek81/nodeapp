==============================
 javascript in viewport  
==============================
var isInViewport = function (elem) {     var bounding = elem.getBoundingClientRect();     return (         bounding.top >= 0 &&         bounding.left >= 0 &&         bounding.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&         bounding.right <= (window.innerWidth || document.documentElement.clientWidth)     ); }; 
  
==============================
2398 at  Tue Oct 12 2021 13:30:12 GMT+0100 (GMT+01:00)
==============================
