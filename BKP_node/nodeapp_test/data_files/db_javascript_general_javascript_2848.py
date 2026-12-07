==============================
 jquery checkbox checked value  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
if ($('#check_id').is(":checked")) {   // it is checked }
//For jQuery 1.6 and above $('#myCheckBoxID').prop('checked', true); //For jQuery Before 1.6 $('#myCheckBoxID').attr('checked','checked');
console.log($('input[name="locationthemes"]:checked').serialize());  //or  $('input[name="locationthemes"]:checked').each(function() {    console.log(this.value); });
if($('#on_or_off_checkbox').is(':checked')){     //I am checked }
if ($('[name="your_input_checkbox_name"]').is(":checked")) {   // it is checked } else {   // it isn't checked	 }
  
==============================
2848 at  Tue Oct 12 2021 13:30:58 GMT+0100 (GMT+01:00)
==============================
