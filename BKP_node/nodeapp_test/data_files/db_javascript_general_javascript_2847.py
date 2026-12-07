==============================
 jquery checkbox checked  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$('.myCheckbox').prop('checked', true); $('.myCheckbox').prop('checked', false);
$( "SELECTOR" ).attr( "checked" )  // Returns &lsquo;true&rsquo; if present on the element, returns undefined if not present $( "SELECTOR" ).prop( "checked" ) // Returns true if checked, false if unchecked. $( "SELECTOR" ).is( ":checked" ) // Returns true if checked, false if unchecked.
if ($('#check_id').is(":checked")) {   // it is checked }
$("checkbox").is(":checked")
 $("#general_no").prop( "checked", true);
  
==============================
2847 at  Tue Oct 12 2021 13:30:57 GMT+0100 (GMT+01:00)
==============================
