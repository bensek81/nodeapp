==============================
 select2 find option by text  
==============================
let long_name = 'Australia'; let $element = $('.country-js') let val = $element.find("option:contains('"+long_name+"')").val() $element.val(val).trigger('change.select2'); 
$("#select").select2("val", $("#select option:contains('Text')").val() ); 
  
==============================
4324 at  Tue Oct 12 2021 13:33:28 GMT+0100 (GMT+01:00)
==============================
