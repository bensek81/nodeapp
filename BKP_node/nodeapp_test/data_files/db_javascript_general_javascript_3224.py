==============================
 js get element distance from top  
==============================
const el = document.getElementById('id') const elDistanceToTop = window.pageYOffset + el.getBoundingClientRect().top
function getPosition(element) {     var xPosition = 0;     var yPosition = 0;      while(element) {         xPosition += (element.offsetLeft - element.scrollLeft + element.clientLeft);         yPosition += (element.offsetTop - element.scrollTop + element.clientTop);         element = element.offsetParent;     }      return { x: xPosition, y: yPosition }; }
  
==============================
3224 at  Tue Oct 12 2021 13:31:35 GMT+0100 (GMT+01:00)
==============================
