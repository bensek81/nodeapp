==============================
 remove element by class  
==============================
function removeElementsByClass(className){     var elements = document.getElementsByClassName(className);     while(elements.length > 0){         elements[0].parentNode.removeChild(elements[0]);     } }
  
==============================
4214 at  Tue Oct 12 2021 13:33:18 GMT+0100 (GMT+01:00)
==============================
