==============================
 jquery cancel ajax request on click  
==============================
var xhr = $.ajax({     type: "POST",     url: "some.php",     data: "name=John&location=Boston",     success: function(msg){        alert( "Data Saved: " + msg );     } });  //kill the request xhr.abort()
  
==============================
2818 at  Tue Oct 12 2021 13:30:55 GMT+0100 (GMT+01:00)
==============================
