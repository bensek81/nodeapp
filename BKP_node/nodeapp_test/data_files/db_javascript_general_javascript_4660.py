==============================
 verify radio checked jquery  
==============================
// jQuery version 1.6 or above use:    $("#myRadioID").prop("checked", true);     //jQuery versions below 1.6 use:  $("#myRadioID").attr('checked', 'checked');
$('#element').click(function() {    if($('#radio_button').is(':checked')) { alert("it's checked"); } }); 
//true if checked and false if not $("#radio").is(':checked'); 
$(document).ready(function(){   $('#submit_button').click(function() {     if (!$("input[name='name']:checked").val()) {        alert('Nothing is checked!');         return false;     }     else {       alert('One of the radio buttons is checked!');     }   }); });
  
==============================
4660 at  Tue Oct 12 2021 13:34:03 GMT+0100 (GMT+01:00)
==============================
