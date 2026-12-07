==============================
 js convert nodelist to array  
==============================
// Get all buttons as a NodeList var btns = document.querySelectorAll('button');  // Convert buttons NodeList to an array var btnsArr = Array.from(btns); 
Array.prototype.slice.call(document.childNodes);
Array.from(nodelist);
//spread the nodelist into an array [...nodelist];
  
==============================
3155 at  Tue Oct 12 2021 13:31:29 GMT+0100 (GMT+01:00)
==============================
