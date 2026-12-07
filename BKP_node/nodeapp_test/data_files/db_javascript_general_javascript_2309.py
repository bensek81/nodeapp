==============================
 javascript get all select options  
==============================
//looping through options select with jQuery  $("#mySelectID option").each(function(){      var thisOptionValue=$(this).val();  });
var options = document.getElementById('mySelectID').options; for (let i = 0; i < options.length; i++) {    console.log(options[i].value);//log the value }
  
==============================
2309 at  Tue Oct 12 2021 13:30:03 GMT+0100 (GMT+01:00)
==============================
