==============================
 jquery detect when a checkbox is checked  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$(".checkbox").change(function() {     if(this.checked) {         //Do stuff     } }); 
$("#out_of_stock_toggle").click(function(){       if($(this).is(':checked')){         //show oos         $(".oos").fadeIn();       }else{         //hide oos         $(".oos").fadeOut();       }     });
  
==============================
2877 at  Tue Oct 12 2021 13:31:00 GMT+0100 (GMT+01:00)
==============================
