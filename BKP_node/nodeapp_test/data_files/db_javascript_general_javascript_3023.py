==============================
 jquery scroll to element  
==============================
$('html, body').animate({   scrollTop: $("#grepperRocks").offset().top });
document.getElementById("divId").scrollIntoView();
$("#button").click(function() {     $([document.documentElement, document.body]).animate({         scrollTop: $("#elementtoScrollToID").offset().top     }, 2000); });
$("#overflow_div").scrollTo("#innerItem"); $("#overflow_div").scrollTo("#innerItem", 2000); //custom animation speed  
jQuery.fn.scrollTo = function(elem, speed) {      $(this).animate({         scrollTop:  $(this).scrollTop() - $(this).offset().top + $(elem).offset().top      }, speed == undefined ? 1000 : speed);      return this;  }; 
  
==============================
3023 at  Tue Oct 12 2021 13:31:16 GMT+0100 (GMT+01:00)
==============================
