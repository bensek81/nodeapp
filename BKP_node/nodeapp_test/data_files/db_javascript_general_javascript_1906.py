==============================
 if checkbox is checked  
==============================
$( "SELECTOR" ).attr( "checked" )  // Returns &lsquo;true&rsquo; if present on the element, returns undefined if not present $( "SELECTOR" ).prop( "checked" ) // Returns true if checked, false if unchecked. $( "SELECTOR" ).is( ":checked" ) // Returns true if checked, false if unchecked.
$(your_checkbox).is(':checked');
if ($('#id_input').is(':checked')) { }
function checkAddress() {     var chkBox = document.getElementById('checkAddress');     if (chkBox.checked)     {         // ..     } }
  
==============================
1906 at  Tue Oct 12 2021 13:29:21 GMT+0100 (GMT+01:00)
==============================
