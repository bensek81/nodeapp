==============================
 jquery ajax basic authentication  
==============================
var username="username_here";  var password="password_here";  $.ajax({    type: "GET",    url: "myapi.php",    dataType: 'json',    headers: {      "Authorization": "Basic " + btoa(username + ":" + password)    },    success: function (result){        console.log(result)    }  });
var username="username_here"; var password="password_here"; $.ajax({   type: "GET",   url: "myapi.php",   dataType: 'json',   headers: {     "Authorization": "Basic " + btoa(username + ":" + password)   },   success: function (result){       console.log(result)   } });
  
==============================
2804 at  Tue Oct 12 2021 13:30:53 GMT+0100 (GMT+01:00)
==============================
