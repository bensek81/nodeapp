==============================
 how to get the value of radio button in jquery  
==============================
$('input[name="name_of_your_radiobutton"]:checked').val();
By LOVE Here , name=Gender is the name attribute value of the radio button  $("input[name='Gender']:checked").val()
$('form input[type=radio]:checked').val();
$("input[name=mygroup][value=" + value + "]").prop('checked', true);
if ($('input[name="radioName"]:checked', '#myForm').length) { 	//Yes, it's checked! }
  
==============================
1709 at  Tue Oct 12 2021 13:29:01 GMT+0100 (GMT+01:00)
==============================
