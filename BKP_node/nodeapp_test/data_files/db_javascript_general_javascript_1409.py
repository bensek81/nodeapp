==============================
 get selected text js  
==============================
// Get highlighted text this way:  window.getSelection().toString()
function disp() {   var text = document.getElementById("text");   var t = text.value.substr(text.selectionStart, text.selectionEnd - text.selectionStart);   alert(t); }
  
==============================
1409 at  Tue Oct 12 2021 13:28:31 GMT+0100 (GMT+01:00)
==============================
