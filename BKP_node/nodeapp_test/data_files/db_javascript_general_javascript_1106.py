==============================
 enable button jquery  
==============================
$( "button" ).prop( "disabled", true );
$('#ButtonId').prop('disabled', false);
$('.class').prop("disabled", true); $('#id').prop("disabled", true);  // As function const disable = (id) => $(`#${id}`).prop("disabled", true);
//jQuery 1.6+ use:  $("#submitButtonID").prop('disabled', true); //disable   $("#submitButtonID").prop('disabled', false); //enable    //jQuery 1.5 and below use:  $("#submitButtonID").attr('disabled','disabled'); //disable   $("#submitButtonID").removeAttr('disabled'); //enable
function disable(i){     $("#rbutton_"+i).prop("disabled",true); }
  
==============================
1106 at  Tue Oct 12 2021 13:27:56 GMT+0100 (GMT+01:00)
==============================
