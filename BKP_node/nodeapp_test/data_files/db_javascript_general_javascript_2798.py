==============================
 jquery add option to select  
==============================
//add option to select with jQuery  $('#selectID').append($('<option>', {      value: 1,      text: 'Option Text'  }));
$('#ID_DO_SELECT').append('<option value="valor">texto</option>'); 
$("#selectList").append(new Option("option text", "value"));
$.each(items, function (i, item) {     $('#mySelect').append($('<option>', {          value: item.value,         text : item.text      })); });
$('#ddlGroup').append(new Option('Select group', '0'));
Add option to a select list of picklist
  
==============================
2798 at  Tue Oct 12 2021 13:30:52 GMT+0100 (GMT+01:00)
==============================
