==============================
 check if radio button is checked  
==============================
$('#element').click(function() {    if($('#radio_button').is(':checked')) { alert("it's checked"); } }); 
$(document).ready(function(){   $('#submit_button').click(function() {     if (!$("input[name='name']:checked").val()) {        alert('Nothing is checked!');         return false;     }     else {       alert('One of the radio buttons is checked!');     }   }); });
if(document.getElementById('gender_Male').checked) {   //Male radio button is checked }else if(document.getElementById('gender_Female').checked) {   //Female radio button is checked }
  
==============================
698 at  Tue Oct 12 2021 13:27:14 GMT+0100 (GMT+01:00)
==============================
