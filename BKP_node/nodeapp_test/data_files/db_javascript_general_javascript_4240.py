==============================
 remove required attribute jquery  
==============================
$('#edit-submitted-first-name').removeAttr('required');
$("button").click(() => {   $("div").removeAttr("id"); // <div id='12' class='nice'></div> --> <div class='nice'></div> });
//jQuery option 1 $('#fieldToRemove').prop('required',false);  //jQuery option 2 $('#fieldToRemove').removeAttr('required');  //with querySelector document.querySelector('#fieldToRemove').required = false;
$("#txtTempHireEndDate").rules("remove", "required")
__code-examples__javascript__remove_required_attribute_jquery__?
$('#edit-submitted-first-name').removeAttr('required');
$("button").click(() => {   $("div").removeAttr("id"); // <div id='12' class='nice'></div> --> <div class='nice'></div> });
//jQuery option 1 $('#fieldToRemove').prop('required',false);  //jQuery option 2 $('#fieldToRemove').removeAttr('required');  //with querySelector document.querySelector('#fieldToRemove').required = false;
$("#txtTempHireEndDate").rules("remove", "required")
  
==============================
4240 at  Tue Oct 12 2021 13:33:20 GMT+0100 (GMT+01:00)
==============================
