==============================
 code for email verification in front end using javascript  
==============================
function validateEmail(email) {     const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;     return re.test(String(email).toLowerCase()); }
function checkEmail() {      var email = document.getElementById('txtEmail');     var filter = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;      if (!filter.test(email.value)) {     alert('Please provide a valid email address');     email.focus;     return false;  } }  - Call the function on Email textbox
  
==============================
753 at  Tue Oct 12 2021 13:27:19 GMT+0100 (GMT+01:00)
==============================
