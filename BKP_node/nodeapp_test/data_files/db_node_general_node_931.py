==============================
 frameworks  nodejs  sendgrid nodejs send email template  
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
sgMail.send(msg);  
==============================
931 at  Thu Oct 14 2021 20:42:10 GMT+0100 (GMT+01:00)
==============================
