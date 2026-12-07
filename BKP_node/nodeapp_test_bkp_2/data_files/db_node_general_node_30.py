==============================
 frameworks  nodejs  JSON Web Token (JWT) set expire time in node js  
==============================
 var token = jwt.sign({email_id:'123@gmail.com'}, "Stack", {
        expiresIn: "10h" // it will be expired after 10 hours
        //expiresIn: "20d" // it will be expired after 20 days
        //expiresIn: 120 // it will be expired after 120ms
        //expiresIn: "120s" // it will be expired after 120s
 });
var token = jwt.sign({email_id:'123@gmail.com'}, "Stack", {

                        expiresIn: '24h' // expires in 24 hours

                         });  
==============================
30 at  Thu Oct 14 2021 20:39:45 GMT+0100 (GMT+01:00)
==============================
