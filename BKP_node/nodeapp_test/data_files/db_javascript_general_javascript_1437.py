==============================
 get value of checked radio button jquery  
==============================
$('input[name="name_of_your_radiobutton"]:checked').val();
By LOVE Here , name=Gender is the name attribute value of the radio button  $("input[name='Gender']:checked").val()
var value = $('input[name="name_of_your_radiobutton"]:checked').val();
$('form input[type=radio]:checked').val();
$("input[name=mygroup][value=" + value + "]").prop('checked', true);
if ($('input[name="radioName"]:checked', '#myForm').length) { 	//Yes, it's checked! }
  
==============================
1437 at  Tue Oct 12 2021 13:28:34 GMT+0100 (GMT+01:00)
==============================
