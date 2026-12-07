==============================
 frameworks  nodejs  how to send sendgrid email with dynamic template nodejs  
==============================
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);
const msg = {
  to: 'recipient@example.org',
  from: 'sender@example.org',
  templateId: 'd-f43daeeaef504760851f727007e0b5d0',
  dynamic_template_data: {
    subject: 'Testing Templates',
    name: 'Some One',
    city: 'Denver',
  },
};
sgMail.send(msg);sendgrid dynamic template nodejs  
==============================
311 at  Thu Oct 14 2021 20:40:34 GMT+0100 (GMT+01:00)
==============================
