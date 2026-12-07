==============================
 html form not submit on enter  
==============================
$(document).ready(function() {   $(window).keydown(function(event){     if(event.keyCode == 13) {       event.preventDefault();       return false;     }   }); });
  
==============================
1887 at  Tue Oct 12 2021 13:29:19 GMT+0100 (GMT+01:00)
==============================
