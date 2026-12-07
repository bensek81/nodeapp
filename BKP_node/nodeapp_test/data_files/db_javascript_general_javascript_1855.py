==============================
 how to uncheck a checkbox in jquery  
==============================
$("#myCheckBox").prop("checked", false);
//jQuery 1.6+ use $('.checkbox').prop('checked', true);  //false for uncheck //jQuery 1.5.x and below use $('.checkbox').attr('checked', true);  //false for uncheck
$('#myCheckbox').prop('checked', true); // Checks it $('#myCheckbox').prop('checked', false); // Unchecks it
if ($("#check_box_id").is(':checked')) {   alert("checked"); }else{   alert("unchecked"); }
$("input:radio[name='NAME']:radio[value='VALUE']").attr("checked",true); $("input:radio[name='NAME']").removeAttr("checked"); 
__code-examples__javascript__how_to_uncheck_a_checkbox_in_jquery__?
$("#myCheckBox").prop("checked", false);
//jQuery 1.6+ use $('.checkbox').prop('checked', true);  //false for uncheck //jQuery 1.5.x and below use $('.checkbox').attr('checked', true);  //false for uncheck
$('#myCheckbox').prop('checked', true); // Checks it $('#myCheckbox').prop('checked', false); // Unchecks it
if ($("#check_box_id").is(':checked')) {   alert("checked"); }else{   alert("unchecked"); }
$("input:radio[name='NAME']:radio[value='VALUE']").attr("checked",true); $("input:radio[name='NAME']").removeAttr("checked"); 
  
==============================
1855 at  Tue Oct 12 2021 13:29:15 GMT+0100 (GMT+01:00)
==============================
