==============================
 jquery select radio  
==============================
// jQuery version 1.6 or above use:    $("#myRadioID").prop("checked", true);     //jQuery versions below 1.6 use:  $("#myRadioID").attr('checked', 'checked');
$(function() {     var $radios = $('input:radio[name=gender]');     if($radios.is(':checked') === false) {         $radios.filter('[value=Male]').prop('checked', true);     } }); 
$("input[type='radio'][name='theme']").click(function() {     var value = $(this).val(); });
!$("input:radio[value='7'][name='employee-type']").prop('checked')
  
==============================
3037 at  Tue Oct 12 2021 13:31:17 GMT+0100 (GMT+01:00)
==============================
