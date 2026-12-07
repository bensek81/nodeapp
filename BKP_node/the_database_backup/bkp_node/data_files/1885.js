1885

Mon Oct 04 2021 19:28:04 GMT+0100 (GMT+01:00)

  code-examples  javascript  retrieve domain from email address node js  ?

var email = "john.doe@email.com";
var name = email.substring(0, email.lastIndexOf("@"));
var domain = email.substring(email.lastIndexOf("@") + 1);
console.log(name); // john.doe console.log( domain ); // email.com

