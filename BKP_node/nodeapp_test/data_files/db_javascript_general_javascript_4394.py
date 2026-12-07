==============================
 set value of radio button jquery  
==============================
$(function() {     var $radios = $('input:radio[name=gender]');     if($radios.is(':checked') === false) {         $radios.filter('[value=Male]').prop('checked', true);     } }); 
$(".nameOfTheClass").prop('checked', true); 
$('#' + newcol).prop('checked',true);
  
==============================
4394 at  Tue Oct 12 2021 13:33:35 GMT+0100 (GMT+01:00)
==============================
