==============================
 validate email javascript  
==============================
function validateEmail (emailAdress) {   let regexEmail = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;   if (emailAdress.match(regexEmail)) {     return true;    } else {     return false;    } }  let emailAdress = "test@gmail.com"; console.log(validateEmail(emailAdress)); 
function validateEmail(email) {     var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;     return re.test(String(email).toLowerCase()); } 
function validateEmail(email) {     const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;     return re.test(String(email).toLowerCase()); }
function isValidEmail(email) {   const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;   return re.test(String(email).toLowerCase()); }
/* Answer to: "email regex javascript" */  ValidateEmail("icecream123@yahoo.com"); // Must be a string  function ValidateEmail(email) { 	var emailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(String(email).toLowerCase()); 	if (email.match(emailformat)) {     	alert("Nice Email!")       	return true;     };     alert("That's not an email?!")     return (false); };
/* JavaScript: validating email address */  isValidEmail("xyz@abc.com"); // true  function isValidEmail(email) { 	var emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/; 	return !!email && typeof email === 'string' 		&& email.match(emailformat)}; };
  
==============================
4653 at  Tue Oct 12 2021 13:34:03 GMT+0100 (GMT+01:00)
==============================
