==============================
 jquery click on parent but not child  
==============================
$(document).ready(function(){     $(".header").click(function(){         $(this).children(".children").toggle();     });    $(".header a").click(function(e) {         e.stopPropagation();    }); });
  
==============================
2855 at  Tue Oct 12 2021 13:30:58 GMT+0100 (GMT+01:00)
==============================
