==============================
 get header height jquery  
==============================
var headerHeight = $('header').outerHeight();  $(window).scroll(function () {     if ($(window).scrollTop() > headerHeight) {          $('#top_nav').slideDown("slow");     }     else{         $('#top_nav').slideUp("fast");     } });
  
==============================
1369 at  Tue Oct 12 2021 13:28:27 GMT+0100 (GMT+01:00)
==============================
