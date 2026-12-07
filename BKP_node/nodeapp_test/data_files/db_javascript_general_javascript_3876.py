==============================
 prevent multiple form submissions javascript  
==============================
var form = document.getElementById('formID'); var submitButton = document.getElementById('submitID');  form.addEventListener('submit', function() {     // Disable the submit button    submitButton.setAttribute('disabled', 'disabled');     // Change the "Submit" text    submitButton.value = 'Please wait...'; 			 }, false);
  
==============================
3876 at  Tue Oct 12 2021 13:32:44 GMT+0100 (GMT+01:00)
==============================
