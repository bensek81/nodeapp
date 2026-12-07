==============================
 each input form jquery  
==============================
$("form#formID :input").each(function(){  var input = $(this); // This is the jquery object of the input, do what you will });
$("form").submit(function(){ return validateForm($(this)) }); function validateForm(form){ var retVal = true; var re; $.each(form.serializeArray(), function(i, field) {   var input = $('input[name='+field.name+']');   field.value = $.trim(field.value);   switch(field.name){     case "name" :         and another cases...       }     })  }
  
==============================
1075 at  Tue Oct 12 2021 13:27:53 GMT+0100 (GMT+01:00)
==============================
