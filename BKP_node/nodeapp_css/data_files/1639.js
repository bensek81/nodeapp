1639

Mon Oct 04 2021 19:27:31 GMT+0100 (GMT+01:00)

  code-examples  javascript  nodemail self signed certificate in certificate chain  ?

var transporter = nodemailer.createTransport({
            host: "outmail.abc.co.th", // hostname       secure: false, // use SSL       port: 25, // port for secure SMTP       auth: {           user: "username@abc.co.th",           pass: "passwordmail"       },       tls: {           rejectUnauthorized: false       }   });   
            Disable your antivirus software

