==============================
 Prevent Double Submit with JavaScript  
==============================
var form = document.getElementById('formID'); var submitButton = document.getElementById('submitID');  form.addEventListener('submit', function() {     // Disable the submit button    submitButton.setAttribute('disabled', 'disabled');     // Change the "Submit" text    submitButton.value = 'Please wait...'; 			 }, false);
  
==============================
233 at  Tue Oct 12 2021 13:26:24 GMT+0100 (GMT+01:00)
==============================
