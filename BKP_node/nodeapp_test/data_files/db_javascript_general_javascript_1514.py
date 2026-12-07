==============================
 how To clear all the input element inside div using jquery  
==============================
$('#inputButtonID').val('');
By LOVE $('#divStaffContent').find('input:text, input:password, select')                     .each(function () {                         $(this).val('');                     });                 } 
$('#shares').val('');
  
==============================
1514 at  Tue Oct 12 2021 13:28:42 GMT+0100 (GMT+01:00)
==============================
