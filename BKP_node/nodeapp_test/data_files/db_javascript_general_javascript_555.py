==============================
 bootstrap alert auto close  
==============================
$("#success-alert").fadeTo(2000, 500).slideUp(500, function(){     $("#success-alert").slideUp(500); }); 
$(document).ready(function() {   $("#success-alert").hide();   $("#myWish").click(function showAlert() {     $("#success-alert").fadeTo(2000, 500).slideUp(500, function() {       $("#success-alert").slideUp(500);     });   }); });
  
==============================
555 at  Tue Oct 12 2021 13:26:58 GMT+0100 (GMT+01:00)
==============================
