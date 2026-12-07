==============================
 jquery uncheck checkbox  
==============================
$("#myCheckBox").prop("checked", false);
$('.myCheckbox').prop('checked', true); $('.myCheckbox').prop('checked', false);
//jQuery 1.6+ use $('.checkbox').prop('checked', true);  //false for uncheck //jQuery 1.5.x and below use $('.checkbox').attr('checked', true);  //false for uncheck
//jQuery 1.6+ use:  $('.checkboxClass').prop('checked', true);  //jQuery 1.5.x and below use:  $('.checkboxClass').attr('checked', true);
$('#myCheckbox').prop('checked', true); // Checks it $('#myCheckbox').prop('checked', false); // Unchecks it
$('#grepperRocks').prop('checked', true);
  
==============================
3080 at  Tue Oct 12 2021 13:31:21 GMT+0100 (GMT+01:00)
==============================
