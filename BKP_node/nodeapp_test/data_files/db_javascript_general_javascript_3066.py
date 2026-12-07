==============================
 jquery submit form on enter  
==============================
//jQuery submit form when Enter key is pressed  $("#myInputID").keypress(function (e) {    if (e.which == 13) {       $("#myFormID").submit();       return false;     }  });  
  
==============================
3066 at  Tue Oct 12 2021 13:31:20 GMT+0100 (GMT+01:00)
==============================
