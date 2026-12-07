==============================
 radio button checked event jquery  
==============================
$('#element').click(function() {    if($('#radio_button').is(':checked')) { alert("it's checked"); } }); 
$('#radio-button-id').click(function() {   if($('#radio-button-id').is(':checked'))    {      //input where you put a value     $('#program').val("radio-button-text");   }                       });
$('input:radio[name="postage"]').change(function(){          if ($(this).val() == 'Yes') {             //true         }         else {             //false         }     });
$(document).ready(function(){   $('#submit_button').click(function() {     if (!$("input[name='name']:checked").val()) {        alert('Nothing is checked!');         return false;     }     else {       alert('One of the radio buttons is checked!');     }   }); });
  
==============================
3922 at  Tue Oct 12 2021 13:32:48 GMT+0100 (GMT+01:00)
==============================
