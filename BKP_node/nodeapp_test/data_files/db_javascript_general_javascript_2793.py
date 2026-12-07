==============================
 jquery add contenteditable="true"  
==============================
$( "#mylabel" ).click(function() {     var value = $('#editablediv').attr('contenteditable');      if (value == 'false') {         $('#editablediv').attr('contenteditable','true');     }     else {         $('#editablediv').attr('contenteditable','false');     } });
  
==============================
2793 at  Tue Oct 12 2021 13:30:52 GMT+0100 (GMT+01:00)
==============================
