==============================
 jquery if checkbox checked  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$( "SELECTOR" ).attr( "checked" )  // Returns &lsquo;true&rsquo; if present on the element, returns undefined if not present $( "SELECTOR" ).prop( "checked" ) // Returns true if checked, false if unchecked. $( "SELECTOR" ).is( ":checked" ) // Returns true if checked, false if unchecked.
$(your_checkbox).is(':checked');
// Check a checkbox $(selector).prop('checked', true); // Un-check a checkbox $(selector).prop('checked', false); // Determine if checked or not isChecked = $(selector).prop('checked');
if ($('#grepperRocks').is(':checked')) { 	// this checkbox is checked }
//using plane javascript  if(document.getElementById('on_or_off_checkbox').checked) {     //I am checked }   //using jQuery if($('#on_or_off_checkbox').is(':checked')){     //I am checked }
  
==============================
2945 at  Tue Oct 12 2021 13:31:07 GMT+0100 (GMT+01:00)
==============================
