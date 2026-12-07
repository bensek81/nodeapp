==============================
 classname toggle js  
==============================
/* var or const followed by its name */.getElementById(/* HTML element ID */); /* var or const's name */.classList.toggle(/* Name of CSS class */); // I hope this helps! 
document.getElementById('myButton').onclick = function() {     this.classList.toggle('active'); }
document.getElementById('myButton').onclick = function() {      var className = ' ' + myButton.className + ' ';      if ( ~className.indexOf(' active ') ) {         this.className = className.replace(' active ', ' ');     } else {         this.className += ' active';     }               }
  
==============================
731 at  Tue Oct 12 2021 13:27:17 GMT+0100 (GMT+01:00)
==============================
