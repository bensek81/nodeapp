==============================
 Disable Multiple Form Submits with Vanilla JavaScript  
==============================
var form = document.getElementById('formID'); var submitButton = document.getElementById('submitID');  form.addEventListener('submit', function() {     // Disable the submit button    submitButton.setAttribute('disabled', 'disabled');     // Change the "Submit" text    submitButton.value = 'Please wait...'; 			 }, false);
  
==============================
189 at  Mon Oct 11 2021 12:22:16 GMT+0100 (GMT+01:00)
==============================
