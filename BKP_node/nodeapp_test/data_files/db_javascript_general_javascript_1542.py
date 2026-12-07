==============================
 how to add json data to xmlhttprequest  
==============================
var xmlhttp = new XMLHttpRequest();   // new HttpRequest instance  var theUrl = "/json-handler"; xmlhttp.open("POST", theUrl); xmlhttp.setRequestHeader("Content-Type", "application/json;charset=UTF-8"); xmlhttp.send(JSON.stringify({ "email": "hello@user.com", "response": { "name": "Tester" } })); 
  
==============================
1542 at  Tue Oct 12 2021 13:28:45 GMT+0100 (GMT+01:00)
==============================
