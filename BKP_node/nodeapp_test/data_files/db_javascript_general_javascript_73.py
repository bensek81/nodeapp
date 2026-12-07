==============================
 Disable Multiple Form Submits with Vanilla JavaScript  
==============================
var form = document.getElementById('formID'); var submitButton = document.getElementById('submitID');  form.addEventListener('submit', function() {     // Disable the submit button    submitButton.setAttribute('disabled', 'disabled');     // Change the "Submit" text    submitButton.value = 'Please wait...'; 			 }, false);
  
==============================
73 at  Tue Oct 12 2021 13:26:07 GMT+0100 (GMT+01:00)
==============================
