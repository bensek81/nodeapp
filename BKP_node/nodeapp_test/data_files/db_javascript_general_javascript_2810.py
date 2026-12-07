==============================
 jquery avoid enter submit  
==============================
$(document).ready(function() {   $(window).keydown(function(event){     if(event.keyCode == 13) {       event.preventDefault();       return false;     }   }); });
  
==============================
2810 at  Tue Oct 12 2021 13:30:54 GMT+0100 (GMT+01:00)
==============================
