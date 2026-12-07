==============================
 frameworks  nodejs  how to set time with jwt token in node js  
==============================
var token = jwt.sign({email_id:'123@gmail.com'}, "Stack", {

                        expiresIn: '24h' // expires in 24 hours

                         }); var token = jwt.sign({email_id:'123@gmail.com'}, "Stack", {
        expiresIn: "10h" // it will be expired after 10 hours
        //expiresIn: "20d" // it will be expired after 20 days
       //expiresIn: 120 // it will be expired after 120ms
 });  
==============================
313 at  Thu Oct 14 2021 20:40:34 GMT+0100 (GMT+01:00)
==============================
