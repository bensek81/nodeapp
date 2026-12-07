var express = require('express');
var router = express.Router();
// load email form
router.get('/send-mail', function(req, res, next) {
    res.render('email-form', {
        title: 'Send Mail with nodejs'
    });
});

// This route will work after submit the form
router.post('/send-email', function(req, res) {

    var receiver = req.body.to;
    var subject = req.body.subject;
    var message = req.body.message;

    var nodemailer = require('nodemailer');
    var transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        requireTLS: true,
        auth: {
            user: process.env.SMTP_USER || 'codingstatus@gmail.com', // enter your email address
            pass: process.env.SMTP_PASS || '********' // enter your visible/encripted password
        }
    });

    var mailOptions = {
        from: process.env.SMTP_USER || 'codingstatus@gmail.com',
        to: receiver,
        subject: subject,
        text: message
    };

    transporter.sendMail(mailOptions, function(error, info) {
        if (error) {
            console.log(error);
        } else {
            console.log('Email was sent successfully: ' + info.response);
        }
    });
    res.render('email-form', {
        title: 'Send Mail with nodejs'
    });
})
module.exports = router;