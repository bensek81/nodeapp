==============================
 jquery check if input is empty on submit  
==============================
var empty = true; $('input[type="text"]').each(function() {    if ($(this).val() != "") {       empty = false;       return false;    } });
  
==============================
2840 at  Tue Oct 12 2021 13:30:57 GMT+0100 (GMT+01:00)
==============================
