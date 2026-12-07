==============================
 ajax post cancel request  
==============================
var xhr = $.ajax({     type: "POST",     url: "some.php",     data: "name=John&location=Boston",     success: function(msg){        alert( "Data Saved: " + msg );     } });  //kill the request xhr.abort()
  
==============================
397 at  Tue Oct 12 2021 13:26:42 GMT+0100 (GMT+01:00)
==============================
