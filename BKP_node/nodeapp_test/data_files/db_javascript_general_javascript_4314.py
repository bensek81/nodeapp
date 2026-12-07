==============================
 scroll to top in javascript duration  
==============================
scrollToPageTopWithSlowAniemation(){    var scrollToTop = window.setInterval(function() {     var pos = window.pageYOffset;     if ( pos > 0 ) {       window.scrollTo( 0, pos - 20 ); // how far to scroll on each step     } else {       window.clearInterval( scrollToPageTopWithSlowAniemation );     }   }, 16);//16 is the duration }  just copy and call this scrollToPageTopWithSlowAniemation();    
  
==============================
4314 at  Tue Oct 12 2021 13:33:27 GMT+0100 (GMT+01:00)
==============================
