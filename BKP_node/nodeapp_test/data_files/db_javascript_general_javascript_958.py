==============================
 detecting screen width in jquery  
==============================
var windowsize = $(window).width();  $(window).resize(function() {   var windowsize = $(window).width(); });  if (windowsize > 440) {   //if the window is greater than 440px wide then turn on jScrollPane..     $('#pane1').jScrollPane({        scrollbarWidth:15,         scrollbarMargin:52     }); } 
  
==============================
958 at  Tue Oct 12 2021 13:27:41 GMT+0100 (GMT+01:00)
==============================
