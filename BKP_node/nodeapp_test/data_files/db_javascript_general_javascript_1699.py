==============================
 how to get text which is in input td using jquery  
==============================
$(function(){     $("#onpressofabutton").click(function(){         var data1 = $(this).find("td:eq(0) input[type='text']").val();         var data2 = $(this).find("td:eq(1) input[type='text']").val();     }); });
  
==============================
1699 at  Tue Oct 12 2021 13:29:00 GMT+0100 (GMT+01:00)
==============================
