==============================
 class onclick jqery  
==============================
$(document).on('click','.addproduct', function(){      //your code here   }); 
$(".yourButtonClass").on('click', function(event){     event.stopPropagation();     event.stopImmediatePropagation();     //(... rest of your JS code) }); 
$(".addproduct").unbind().click(function(){    //do something  }); 
  
==============================
729 at  Tue Oct 12 2021 13:27:17 GMT+0100 (GMT+01:00)
==============================
