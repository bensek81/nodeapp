==============================
 print mouse click x and y  
==============================
function printMousePos(event) {   document.body.textContent =     "clientX: " + event.clientX +     " - clientY: " + event.clientY; }  document.addEventListener("click", printMousePos);
  
==============================
3883 at  Tue Oct 12 2021 13:32:44 GMT+0100 (GMT+01:00)
==============================
