==============================
 focus js  
==============================
document.getElementById("ThingToSetFocusOn").focus();
focusMethod = function getFocus() {             document.getElementById("myButton").focus(); }
const form = document.getElementById('form');  form.addEventListener('focus', (event) => {   event.target.style.background = 'pink';     }, true);  form.addEventListener('blur', (event) => {   event.target.style.background = '';     }, true);
focusMethod = function getFocus() {              document.getElementById("myTextField").focus(); }
focusMethod = function getFocus() { document.getElementById("myButton").focus() }
<input type="text" id="myTextField" value="Text field."> <p></p> <button type="button" onclick="focusMethod()">Click me to focus on the text field!</button> 
  
==============================
1243 at  Tue Oct 12 2021 13:28:14 GMT+0100 (GMT+01:00)
==============================
