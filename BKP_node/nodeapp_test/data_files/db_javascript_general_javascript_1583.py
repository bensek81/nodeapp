==============================
 how to check the checkbox in jquery  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$('.myCheckbox').prop('checked', true); $('.myCheckbox').prop('checked', false);
//jQuery 1.6+ use $('.checkbox').prop('checked', true);  //false for uncheck //jQuery 1.5.x and below use $('.checkbox').attr('checked', true);  //false for uncheck
$("checkbox").is(":checked")
// Check a checkbox $(selector).prop('checked', true); // Un-check a checkbox $(selector).prop('checked', false); // Determine if checked or not isChecked = $(selector).prop('checked');
check all checkbox whit button  // Check #x $( "#x" ).prop( "checked", true );   // Uncheck #x $( "#x" ).prop( "checked", false );   example        $('.checkAll').click(function () {                 if($(':checkbox').is(':checked')){                     $(':checkbox').prop( "checked", false );                 }else{                     $(':checkbox').prop( "checked", true );                 }             }) 
  
==============================
1583 at  Tue Oct 12 2021 13:28:49 GMT+0100 (GMT+01:00)
==============================
