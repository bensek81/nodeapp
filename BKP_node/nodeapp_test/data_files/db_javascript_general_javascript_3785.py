==============================
 on page fully loaded jquery  
==============================
$(window).load(function () {     .... });  If you have to wait for an iframe (and do not care about the assets, just the  DOM) - try this:  $(document).ready(function() {      $('iframe').load(function() {         // do something     }); });
  
==============================
3785 at  Tue Oct 12 2021 13:32:35 GMT+0100 (GMT+01:00)
==============================
