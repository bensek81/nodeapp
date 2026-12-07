==============================
 how to serialize form data in jquery  
==============================
        $("button").click(function(){    $("div").text($("form").serialize());   });     
var data = {}; $(".form-selector").serializeArray().map(function(x){data[x.name] = x.value;});  
  
==============================
1831 at  Tue Oct 12 2021 13:29:13 GMT+0100 (GMT+01:00)
==============================
