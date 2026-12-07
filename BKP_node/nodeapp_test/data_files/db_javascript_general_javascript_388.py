==============================
 ajax beforesend  
==============================
beforeSend: function() {         // setting a timeout         $(placeholder).addClass('loading');     },
$.ajax({   type: "POST",   url: url,   data: data,   success: success,   dataType: dataType }); 
var xhr = $.ajax({      type: "GET",      url: "https://www.codegrepper.com/myapi.php",      success: function(response){         //do something      }  });    xhr.abort(); //kill the request
  
==============================
388 at  Tue Oct 12 2021 13:26:41 GMT+0100 (GMT+01:00)
==============================
