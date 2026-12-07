==============================
 toggle css class in javascript  
==============================
/* var or const followed by its name */.getElementById(/* HTML element ID */); /* var or const's name */.classList.toggle(/* Name of CSS class */); // I hope this helps! 
document.getElementById('myButton').onclick = function() {     this.classList.toggle('active'); }
$( "#foo" ).toggleClass( 'className', addOrRemoveOptional ); 
var menu = document.querySelector('.menu') // Using a class instead, see note below. menu.classList.toggle('hidden-phone');
onClick() {     alert("clicked");     $('.'+ styles.transform ).toggleClass(styles.transform-active);   }
document.getElementById('myButton').onclick = function() {      var className = ' ' + myButton.className + ' ';      if ( ~className.indexOf(' active ') ) {         this.className = className.replace(' active ', ' ');     } else {         this.className += ' active';     }               }
  
==============================
4546 at  Tue Oct 12 2021 13:33:50 GMT+0100 (GMT+01:00)
==============================
