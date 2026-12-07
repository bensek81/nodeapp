==============================
 nodemail self signed certificate in certificate chain  
==============================
var transporter = nodemailer.createTransport({       host: "outmail.abc.co.th", // hostname       secure: false, // use SSL       port: 25, // port for secure SMTP       auth: {           user: "username@abc.co.th",           pass: "passwordmail"       },       tls: {           rejectUnauthorized: false       }   });   
Disable your antivirus software
  
==============================
3729 at  Tue Oct 12 2021 13:32:29 GMT+0100 (GMT+01:00)
==============================
