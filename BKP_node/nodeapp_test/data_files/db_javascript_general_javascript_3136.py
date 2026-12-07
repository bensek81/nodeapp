==============================
 js check if element into view  
==============================
function isInViewport(element) {     const rect = element.getBoundingClientRect();     return (         rect.top >= 0 &&         rect.left >= 0 &&         rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&         rect.right <= (window.innerWidth || document.documentElement.clientWidth)     ); }
  
==============================
3136 at  Tue Oct 12 2021 13:31:27 GMT+0100 (GMT+01:00)
==============================
