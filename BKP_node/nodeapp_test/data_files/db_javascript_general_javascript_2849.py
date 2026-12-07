==============================
 jquery checkbox is checked  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$('.myCheckbox').prop('checked', true); $('.myCheckbox').prop('checked', false);
// jQuery version 1.6 or above use:    $("#myRadioID").prop("checked", true);     //jQuery versions below 1.6 use:  $("#myRadioID").attr('checked', 'checked');
if ($('#check_id').is(":checked")) {   // it is checked }
$("checkbox").is(":checked")
$(".checkbox").change(function() {     if(this.checked) {         //Do stuff     } }); 
  
==============================
2849 at  Tue Oct 12 2021 13:30:58 GMT+0100 (GMT+01:00)
==============================
