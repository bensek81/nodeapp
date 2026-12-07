==============================
 how to give a label padding through jquery  
==============================
 $(document).ready(function() {     var paddingTop = 10;     $(".box h3").not(":first").each(function() {         $(this).css("paddingTop",paddingTop+"px");         paddingTop +=10;     }); }); 
 $(document).ready(function() {     $(".box h3").not(":first").css("paddingTop","10px"); }); 
  
==============================
1717 at  Tue Oct 12 2021 13:29:02 GMT+0100 (GMT+01:00)
==============================
