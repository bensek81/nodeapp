==============================
 how to get name array value in jquery  
==============================
var values = $("input[name='pname[]']")               .map(function(){return $(this).val();}).get(); 
  
==============================
1691 at  Tue Oct 12 2021 13:28:59 GMT+0100 (GMT+01:00)
==============================
