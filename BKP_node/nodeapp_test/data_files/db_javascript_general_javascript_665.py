==============================
 check a checkbox jquery  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$('.myCheckbox').prop('checked', true); $('.myCheckbox').prop('checked', false);
//jQuery 1.6+ use:  $('.checkboxClass').prop('checked', true);  //jQuery 1.5.x and below use:  $('.checkboxClass').attr('checked', true);
$("checkbox").is(":checked")
$('#grepperRocks').prop('checked', true);
// Check a checkbox $(selector).prop('checked', true); // Un-check a checkbox $(selector).prop('checked', false); // Determine if checked or not isChecked = $(selector).prop('checked');
  
==============================
665 at  Tue Oct 12 2021 13:27:11 GMT+0100 (GMT+01:00)
==============================
