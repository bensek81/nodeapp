==============================
 frameworks  nodejs  send mail in node js without password  
==============================
const sendmail = require('sendmail')();

sendmail({
  from: 'test@finra.org',
  to: 'YOUR@gmail.com',
  subject: 'Hello World',
  html: 'Mail of test sendmail '
}, function (err, reply) {
  console.log(err && err.stack)
  console.dir(reply)
})
  
==============================
925 at  Thu Oct 14 2021 20:42:09 GMT+0100 (GMT+01:00)
==============================
