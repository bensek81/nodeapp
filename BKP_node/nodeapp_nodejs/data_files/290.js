290

Thu Oct 14 2021 20:40:32 GMT+0100 (GMT+01:00)

 frameworks  nodejs  how to make use of nodejs single thread to read files and attach data

var mailer = require('nodemailer');
mailer.SMTP = {
    host: 'host.com',
    port: 587,
    use_authentication: true,
    user: 'you@example.com',
    pass: 'xxxxxx'
};

Then read a file and send an email:

    fs.readFile("./attachment.txt", function(err, data) {

        mailer.send_mail({
                sender: 'sender@sender.com',
                to: 'dest@dest.com',
                subject: 'Attachment!',
                body: 'mail content...',
                attachments: [{
                    'filename': 'attachment.txt',
                    'content': data
                }]
            }),
            function(err, success) {
                if (err) {
                    // Handle error
                }

            }
    });

