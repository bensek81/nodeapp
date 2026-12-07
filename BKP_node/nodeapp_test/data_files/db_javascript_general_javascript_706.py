==============================
 check radio button is checked jquery  
==============================
// jQuery version 1.6 or above use:    $("#myRadioID").prop("checked", true);     //jQuery versions below 1.6 use:  $("#myRadioID").attr('checked', 'checked');
$('input:radio[name="postage"]').change(function(){          if ($(this).val() == 'Yes') {             //true         }         else {             //false         }     });
$(document).ready(function(){   $('#submit_button').click(function() {     if (!$("input[name='name']:checked").val()) {        alert('Nothing is checked!');         return false;     }     else {       alert('One of the radio buttons is checked!');     }   }); });
  
==============================
706 at  Tue Oct 12 2021 13:27:15 GMT+0100 (GMT+01:00)
==============================
