==============================
 jQuery check a radio button  
==============================
// jQuery version 1.6 or above use:    $("#myRadioID").prop("checked", true);     //jQuery versions below 1.6 use:  $("#myRadioID").attr('checked', 'checked');
$('#element').click(function() {    if($('#radio_button').is(':checked')) { alert("it's checked"); } }); 
$("checkbox").is(":checked")
//true if checked and false if not $("#radio").is(':checked'); 
$("input:radio[name='thename']").each(function(i) {        this.checked = false; });
BY LOVE if ($("input[name='Gender']:checked").length == 0)
  
==============================
2015 at  Tue Oct 12 2021 13:29:32 GMT+0100 (GMT+01:00)
==============================
