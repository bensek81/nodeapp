==============================
 jquery check if checkbox is checked  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$( "SELECTOR" ).attr( "checked" )  // Returns &lsquo;true&rsquo; if present on the element, returns undefined if not present $( "SELECTOR" ).prop( "checked" ) // Returns true if checked, false if unchecked. $( "SELECTOR" ).is( ":checked" ) // Returns true if checked, false if unchecked.
if (!$("#checkboxID").is(":checked")) {     // do something if the checkbox is NOT checked }
$(your_checkbox).is(':checked');
// Check a checkbox $(selector).prop('checked', true); // Un-check a checkbox $(selector).prop('checked', false); // Determine if checked or not isChecked = $(selector).prop('checked');
if($('#on_or_off_checkbox').is(':checked')){     //I am checked }
  
==============================
2834 at  Tue Oct 12 2021 13:30:56 GMT+0100 (GMT+01:00)
==============================
