==============================
 check if click is inside div javascript  
==============================
var container = document.getElementsByClassName('container')[0]; document.addEventListener('click', function( event ) {   if (container !== event.target && !container.contains(event.target)) {         console.log('clicking outside the div');   } }); 
  
==============================
684 at  Tue Oct 12 2021 13:27:13 GMT+0100 (GMT+01:00)
==============================
