==============================
 jquery checkbox change event  
==============================
//jQuery listen for checkbox change  $("#myCheckBoxID").change(function() {      if(this.checked) {          //I am checked      }else{          //I'm not checked      }  });
$(document).ready(function() {     //set initial state.     $('#textbox1').val($(this).is(':checked'));      $('#checkbox1').change(function() {         if($(this).is(":checked")) {             var returnVal = confirm("Are you sure?");             $(this).attr("checked", returnVal);         }         $('#textbox1').val($(this).is(':checked'));             }); });
 $('[name="SelectedGroup"]').prop('checked', true);
$('#checkbox1').mousedown(function() {     if (!$(this).is(':checked')) {         this.checked = confirm("Are you sure?");         $(this).trigger("change");     } });
$('input[type="checkbox"]').change(function() {     alert ("The element with id " + this.id + " changed."); });
$(document).ready(function() {     //set initial state.     $('#textbox1').val(this.checked);      $('#checkbox1').change(function() {         if(this.checked) {             var returnVal = confirm("Are you sure?");             $(this).prop("checked", returnVal);         }         $('#textbox1').val(this.checked);             }); });
  
==============================
2846 at  Tue Oct 12 2021 13:30:57 GMT+0100 (GMT+01:00)
==============================
