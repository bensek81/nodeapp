==============================
 jquery each break  
==============================
$.each(array, function(key, value) {      if(value === "foo") {         return false; // breaks     } });  // or  $(selector).each(function() {   if (condition) {     return false;   } });
return false; // this is equivalent of 'break' for jQuery loop return;       // this is equivalent of 'continue' for jQuery loop
$.each(array, function(key, value) {      if(value === "foo") {         return false; // breaks     } });  // or  $(selector).each(function() {   if (condition) {     return false;   } }); 
  
==============================
2893 at  Tue Oct 12 2021 13:31:02 GMT+0100 (GMT+01:00)
==============================
