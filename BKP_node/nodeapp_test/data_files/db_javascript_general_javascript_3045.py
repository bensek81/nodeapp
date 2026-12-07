==============================
 jquery set checkbox  
==============================
//jQuery 1.6+ use $('.checkbox').prop('checked', true); //jQuery 1.5.x and below use $('.checkbox').attr('checked', true);
$('.myCheckbox').prop('checked', true); $('.myCheckbox').prop('checked', false);
//jQuery 1.6+ use:  $('.checkboxClass').prop('checked', true);  //jQuery 1.5.x and below use:  $('.checkboxClass').attr('checked', true);
//For jQuery 1.6 and above $('#myCheckBoxID').prop('checked', true); //For jQuery Before 1.6 $('#myCheckBoxID').attr('checked','checked');
$('#grepperRocks').prop('checked', true);
// Check #x $( "#x" ).prop( "checked", true );   // Uncheck #x $( "#x" ).prop( "checked", false );
  
==============================
3045 at  Tue Oct 12 2021 13:31:18 GMT+0100 (GMT+01:00)
==============================
