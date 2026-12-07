==============================
 how to send json in js with post  
==============================
// Sending and receiving data in JSON format using POST method // var xhr = new XMLHttpRequest(); var url = "url"; xhr.open("POST", url, true); xhr.setRequestHeader("Content-Type", "application/json"); xhr.onreadystatechange = function () {     if (xhr.readyState === 4 && xhr.status === 200) {         var json = JSON.parse(xhr.responseText);         console.log(json.email + ", " + json.password);     } }; var data = JSON.stringify({"email": "hey@mail.com", "password": "101010"}); xhr.send(data); 
  
==============================
1829 at  Tue Oct 12 2021 13:29:13 GMT+0100 (GMT+01:00)
==============================
