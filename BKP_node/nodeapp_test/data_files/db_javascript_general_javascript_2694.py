==============================
 javascript submit form when enter key pressed  
==============================
//submit form when 'Enter' key is pressed while in myInputID document.getElementById("myInputID").addEventListener("keyup", function(event) {     if (event.keyCode === 13) {     	document.getElementById("myFormID").submit(); 		return false;     } });
  
==============================
2694 at  Tue Oct 12 2021 13:30:42 GMT+0100 (GMT+01:00)
==============================
