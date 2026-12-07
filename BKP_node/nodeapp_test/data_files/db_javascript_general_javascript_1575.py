==============================
 how to check if enter is pressed javascript  
==============================
$('#usersearch').keydown(function(e){     if(e.keyCode === 13){             alert("Enter was pressed ");      }   });
var el = document.getElementById("myInputID"); el.addEventListener("keyup", function(event) {     if (event.key === "Enter") {         // Enter key was hit     } });
  
==============================
1575 at  Tue Oct 12 2021 13:28:48 GMT+0100 (GMT+01:00)
==============================
