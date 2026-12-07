==============================
 UnhandledPromiseRejectionWarning: MongoParseError: URI does not have hostname, domain name and tld  
==============================
Ensure special characters in your password are encoded.  For example if your password contains '#' you should replace the literal '#' character with '#' where 23 is the hex code for '#'  see: https://docs.atlas.mongodb.com/troubleshoot-connection/#special-characters-in-connection-string-password
You should encode your password, for example, my password  had # character in it I used this site to convert # to hex which is 23 https://cryptii.com/pipes/hex-to-text Now, after converting it you need to put it inside your js  file like this # 
  
==============================
284 at  Tue Oct 12 2021 13:26:30 GMT+0100 (GMT+01:00)
==============================
