==============================
 jquery is checked  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$( "SELECTOR" ).attr( "checked" )  // Returns &lsquo;true&rsquo; if present on the element, returns undefined if not present $( "SELECTOR" ).prop( "checked" ) // Returns true if checked, false if unchecked. $( "SELECTOR" ).is( ":checked" ) // Returns true if checked, false if unchecked.
if ($('#check_id').is(":checked")) {   // it is checked }
$("checkbox").is(":checked")
$(".checkbox").change(function() {     if(this.checked) {         //Do stuff     } }); 
if ($('[name="your_input_checkbox_name"]').is(":checked")) {   // it is checked } else {   // it isn't checked	 }
  
==============================
2956 at  Tue Oct 12 2021 13:31:08 GMT+0100 (GMT+01:00)
==============================
