==============================
 jquery prevent event bubbling  
==============================
$('myclass').bind('amodaldestroy'), function(event) {     ....does something....     event.stopPropagation(); }); 
  
==============================
2993 at  Tue Oct 12 2021 13:31:12 GMT+0100 (GMT+01:00)
==============================
