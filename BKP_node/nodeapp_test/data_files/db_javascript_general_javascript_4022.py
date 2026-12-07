==============================
 react native get numeric random string length of 5 characters  
==============================
function randomString(length, chars) {     var result = '';     for (var i = length; i > 0; --i) result += chars[Math.floor(Math.random() * chars.length)];     return result; } var rString = randomString(32, '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ');
  
==============================
4022 at  Tue Oct 12 2021 13:32:58 GMT+0100 (GMT+01:00)
==============================
