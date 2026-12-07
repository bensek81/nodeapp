==============================
 jquery add disabled to button  
==============================
$("#button").attr("disabled", true);
$( "button" ).prop( "disabled", true );
 $('#edit').click(function(){ // click to             $('.inputDisabled').attr('disabled',false); // removing disabled in this class  });
$('.class').prop("disabled", true); $('#id').prop("disabled", true);  // As function const disable = (id) => $(`#${id}`).prop("disabled", true);
//for a class $('.inputDisabled').prop("disabled", false); //for a ID $('#inputDisabled').prop("disabled", false);
$("#edit").click(function(event){    event.preventDefault();    $('.inputDisabled').prop("disabled", false); // Element(s) are now enabled. });
__code-examples__javascript__jquery_add_disabled_to_button__?
$("#button").attr("disabled", true);
$( "button" ).prop( "disabled", true );
 $('#edit').click(function(){ // click to             $('.inputDisabled').attr('disabled',false); // removing disabled in this class  });
$('.class').prop("disabled", true); $('#id').prop("disabled", true);  // As function const disable = (id) => $(`#${id}`).prop("disabled", true);
//for a class $('.inputDisabled').prop("disabled", false); //for a ID $('#inputDisabled').prop("disabled", false);
$("#edit").click(function(event){    event.preventDefault();    $('.inputDisabled').prop("disabled", false); // Element(s) are now enabled. });
  
==============================
2794 at  Tue Oct 12 2021 13:30:52 GMT+0100 (GMT+01:00)
==============================
