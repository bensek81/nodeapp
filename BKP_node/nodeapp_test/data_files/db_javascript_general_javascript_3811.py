==============================
 open submenu jquery  
==============================
$('.nav li > .sub-menu').parent().hover(function() {   var submenu = $(this).children('.sub-menu');   if ( $(submenu).is(':hidden') ) {     $(submenu).slideDown(200);   } else {     $(submenu).slideUp(200);   } });
  
==============================
3811 at  Tue Oct 12 2021 13:32:37 GMT+0100 (GMT+01:00)
==============================
