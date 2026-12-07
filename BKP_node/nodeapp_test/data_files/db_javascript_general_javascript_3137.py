==============================
 js check if email is valid  
==============================
function validateEmail (emailAdress) {   let regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;   if (emailAdress.match(regexEmail)) {     return true;    } else {     return false;    } }  let emailAdress = "test@gmail.com"; console.log(validateEmail(emailAdress)); 
function isValidEmail(email) {   const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;   return re.test(String(email).toLowerCase()); }
/* Answer to: "email regex javascript" */  ValidateEmail("icecream123@yahoo.com"); // Must be a string  function ValidateEmail(email) { 	var emailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(String(email).toLowerCase()); 	if (email.match(emailformat)) {     	alert("Nice Email!")       	return true;     };     alert("That's not an email?!")     return (false); };
/* JavaScript: validating email address */  isValidEmail("xyz@abc.com"); // true  function isValidEmail(email) { 	var emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/; 	return !!email && typeof email === 'string' 		&& email.match(emailformat)}; };
function ValidateEmail(mail)  {  if (/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(myForm.emailAddr.value))   {     return (true)   }     alert("You have entered an invalid email address!")     return (false) }  
function ValidateEmail(inputText) { var mailformat = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/; if(inputText.value.match(mailformat)) { alert("Valid email address!"); document.form1.text1.focus(); return true; } else { alert("You have entered an invalid email address!"); document.form1.text1.focus(); return false; } }  
  
==============================
3137 at  Tue Oct 12 2021 13:31:27 GMT+0100 (GMT+01:00)
==============================
