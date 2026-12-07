==============================
 jquery check checkbox  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$('.myCheckbox').prop('checked', true); $('.myCheckbox').prop('checked', false);
// jQuery version 1.6 or above use:    $("#myRadioID").prop("checked", true);     //jQuery versions below 1.6 use:  $("#myRadioID").attr('checked', 'checked');
//jQuery 1.6+ use:  $('.checkboxClass').prop('checked', true);  //jQuery 1.5.x and below use:  $('.checkboxClass').attr('checked', true);
$("checkbox").is(":checked")
$(your_checkbox).is(':checked');
  
==============================
2831 at  Tue Oct 12 2021 13:30:56 GMT+0100 (GMT+01:00)
==============================
