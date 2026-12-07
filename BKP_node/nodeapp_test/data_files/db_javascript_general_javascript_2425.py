==============================
 javascript leave page warning  
==============================
window.addEventListener("beforeunload", function (e) {     var confirmationMessage = 'It looks like you have been editing something. '                             + 'If you leave before saving, your changes will be lost.';      (e || window.event).returnValue = confirmationMessage; //Gecko + IE     return confirmationMessage; //Gecko + Webkit, Safari, Chrome etc. });
  
==============================
2425 at  Tue Oct 12 2021 13:30:15 GMT+0100 (GMT+01:00)
==============================
