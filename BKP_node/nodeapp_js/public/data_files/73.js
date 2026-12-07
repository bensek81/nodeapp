73

Tue Oct 12 2021 12:26:07 GMT+0000 (temps universel coordonné)

 Disable Multiple Form Submits with Vanilla JavaScript

var form = document.getElementById('formID');
var submitButton = document.getElementById('submitID');
form.addEventListener('submit', function() { // Disable the submit button    submitButton.setAttribute('disabled', 'disabled');     // Change the "Submit" text    submitButton.value = 'Please wait...'; 			 }, false);

