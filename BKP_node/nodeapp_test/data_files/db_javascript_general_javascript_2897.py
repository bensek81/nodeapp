==============================
 jquery enable submit button  
==============================
$("#button").attr("disabled", true);
//jQuery 1.6+ use:  $("#submitButtonID").prop('disabled', true); //disable   $("#submitButtonID").prop('disabled', false); //enable    //jQuery 1.5 and below use:  $("#submitButtonID").attr('disabled','disabled'); //disable   $("#submitButtonID").removeAttr('disabled'); //enable
function disable(i){     $("#rbutton_"+i).prop("disabled",true); }
  
==============================
2897 at  Tue Oct 12 2021 13:31:03 GMT+0100 (GMT+01:00)
==============================
