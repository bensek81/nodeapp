==============================
 how to append select option in jquery  
==============================
//add option to select with jQuery  $('#selectID').append($('<option>', {      value: 1,      text: 'Option Text'  }));
$('#ddlGroup').append(new Option('Select group', '0'));
Here , object contains the list of values  $.each(obj , function (key, value) {                                 $('#GroupName').append($('<option>',                                     {                                     value: value.id,                                     text: value.Group_Name                                 })); 
Add option to a select list of picklist
  
==============================
1550 at  Tue Oct 12 2021 13:28:45 GMT+0100 (GMT+01:00)
==============================
