==============================
 ajax error get output  
==============================
$.ajax({     type:     "post",     data:     {id: 0},     cache:    false,     url:      "doIt.php",     dataType: "text",     error: function (request, error) {         console.log(arguments);         alert(" Can't do because: " + error);     },     success: function () {         alert(" Done ! ");     } });
  
==============================
393 at  Tue Oct 12 2021 13:26:42 GMT+0100 (GMT+01:00)
==============================
