1329

Mon Oct 04 2021 19:26:47 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery submit form on enter  ?

//jQuery submit form when Enter key is pressed  $("#myInputID").keypress(function (e) {    if (e.which == 13) {       $("#myFormID").submit();       return false;     }  });

