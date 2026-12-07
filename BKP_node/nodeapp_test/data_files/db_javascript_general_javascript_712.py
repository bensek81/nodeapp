==============================
 checkbox is checked jquery  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$('.myCheckbox').prop('checked', true); $('.myCheckbox').prop('checked', false);
$("checkbox").is(":checked")
$(".checkbox").change(function() {     if(this.checked) {         //Do stuff     } }); 
$(your_checkbox).is(':checked');
$("#out_of_stock_toggle").click(function(){       if($(this).is(':checked')){         //show oos         $(".oos").fadeIn();       }else{         //hide oos         $(".oos").fadeOut();       }     });
  
==============================
712 at  Tue Oct 12 2021 13:27:15 GMT+0100 (GMT+01:00)
==============================
