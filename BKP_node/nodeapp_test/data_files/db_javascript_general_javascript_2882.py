==============================
 jquery disable enter key submit  
==============================
$(document).on('keyup keypress', 'input', function(e) {   if(e.which == 13) {     e.preventDefault();     return false;   } });
  
==============================
2882 at  Tue Oct 12 2021 13:31:01 GMT+0100 (GMT+01:00)
==============================
