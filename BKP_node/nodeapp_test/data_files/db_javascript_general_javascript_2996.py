==============================
 jquery radio button checked event  
==============================
$('input[type=radio][name=bedStatus]').change(function() {     if (this.value == 'allot') {         alert("Allot Thai Gayo Bhai");     }     else if (this.value == 'transfer') {         alert("Transfer Thai Gayo");     } });
$('#element').click(function() {    if($('#radio_button').is(':checked')) { alert("it's checked"); } }); 
$('#radio-button-id').click(function() {   if($('#radio-button-id').is(':checked'))    {      //input where you put a value     $('#program').val("radio-button-text");   }                       });
$('input:radio[name="postage"]').change(function(){          if ($(this).val() == 'Yes') {             //true         }         else {             //false         }     });
$(document).ready(function(){   $('#submit_button').click(function() {     if (!$("input[name='name']:checked").val()) {        alert('Nothing is checked!');         return false;     }     else {       alert('One of the radio buttons is checked!');     }   }); });
$(".nameOfTheClass").prop('checked', true); 
  
==============================
2996 at  Tue Oct 12 2021 13:31:13 GMT+0100 (GMT+01:00)
==============================
