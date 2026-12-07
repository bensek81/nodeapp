==============================
 how to disable ctrl key using javascript  
==============================
document.addEventListener("keydown", function (event) {     if (event.ctrlKey) {         event.preventDefault();     }    });
  
==============================
1627 at  Tue Oct 12 2021 13:28:53 GMT+0100 (GMT+01:00)
==============================
