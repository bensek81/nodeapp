==============================
 retrieve domain from email address node js  
==============================
var email = "john.doe@email.com"; var name   = email.substring(0, email.lastIndexOf("@")); var domain = email.substring(email.lastIndexOf("@") +1);  console.log( name );   // john.doe console.log( domain ); // email.com
  
==============================
4278 at  Tue Oct 12 2021 13:33:24 GMT+0100 (GMT+01:00)
==============================
