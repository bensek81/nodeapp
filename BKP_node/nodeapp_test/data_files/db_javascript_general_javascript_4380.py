==============================
 set focus javascript  
==============================
document.getElementById("ThingToSetFocusOn").focus();
focusMethod = function getFocus() {             document.getElementById("myButton").focus(); }
window.onload=function(){  document.getElementById("id_here").focus(); } // id_here = put the id of the HTML element where you want to set focus.
<input type="text" id="myTextField" value="Text field."> <p></p> <button type="button" onclick="focusMethod()">Click me to focus on the text field!</button> 
  
==============================
4380 at  Tue Oct 12 2021 13:33:34 GMT+0100 (GMT+01:00)
==============================
