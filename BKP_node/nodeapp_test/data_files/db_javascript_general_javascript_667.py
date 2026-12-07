==============================
 check checkbox by jquery  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$('.myCheckbox').prop('checked', true); $('.myCheckbox').prop('checked', false);
$("checkbox").is(":checked")
// Check a checkbox $(selector).prop('checked', true); // Un-check a checkbox $(selector).prop('checked', false); // Determine if checked or not isChecked = $(selector).prop('checked');
if ($('#grepperRocks').is(':checked')) { 	// this checkbox is checked }
$('.myCheckbox')[0].checked = true; $('.myCheckbox')[0].checked = false;
  
==============================
667 at  Tue Oct 12 2021 13:27:11 GMT+0100 (GMT+01:00)
==============================
