==============================
 laravel change'please fill out this field' to arabic  
==============================
//Change default validity message 'please fill out this field' to your language //Add following code in JavaScript $("form :input").each(function(){     var input = $(this);     var msg   = 'Message in your language';     input.on('change invalid input', function(){         input[0].setCustomValidity('');         if(!(input[0].validity.tooLong || input[0].validity.tooShort)){             if (! input[0].validity.valid) {                 input[0].setCustomValidity(msg);             }         }     }); });
  
==============================
3445 at  Tue Oct 12 2021 13:31:59 GMT+0100 (GMT+01:00)
==============================
