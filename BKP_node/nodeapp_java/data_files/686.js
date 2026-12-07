686

Mon Oct 04 2021 19:25:14 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to add json data to xmlhttprequest  ?

var xmlhttp = new XMLHttpRequest(); // new HttpRequest instance  var theUrl = "/json-handler"; xmlhttp.open("POST", theUrl); xmlhttp.setRequestHeader("Content-Type", "application/json;charset=UTF-8"); xmlhttp.send(JSON.stringify({ "email": "hello@user.com", "response": { "name": "Tester" } }));

