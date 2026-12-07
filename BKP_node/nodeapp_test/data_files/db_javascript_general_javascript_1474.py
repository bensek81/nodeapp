==============================
 google script send email  
==============================
MailApp.sendEmail({     to: "recipient@example.com",     subject: "Logos",     htmlBody: "inline Google Logo<img src='cid:googleLogo'> images! <br>" +               "inline YouTube Logo <img src='cid:youtubeLogo'>",     inlineImages:       {         googleLogo: googleLogoBlob,         youtubeLogo: youtubeLogoBlob       }   });
  
==============================
1474 at  Tue Oct 12 2021 13:28:38 GMT+0100 (GMT+01:00)
==============================
