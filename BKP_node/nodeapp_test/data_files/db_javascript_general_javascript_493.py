==============================
 application/x-www-form-urlencoded javascript fetch  
==============================
var details = {     'userName': 'test@gmail.com',     'password': 'Password!',     'grant_type': 'password' };  var formBody = []; for (var property in details) {   var encodedKey = encodeURIComponent(property);   var encodedValue = encodeURIComponent(details[property]);   formBody.push(encodedKey + "=" + encodedValue); } formBody = formBody.join("&");  fetch('https://example.com/login', {   method: 'POST',   headers: {     'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'   },   body: formBody })
  
==============================
493 at  Tue Oct 12 2021 13:26:52 GMT+0100 (GMT+01:00)
==============================
