==============================
 disable textbox jquery  
==============================
  $("#radiobutt input[type=radio]").each(function(i){     $(this).click(function () {         if(i==2) { //3rd radiobutton             $("#textbox1").attr("disabled", "disabled");              $("#checkbox1").attr("disabled", "disabled");          }         else {             $("#textbox1").removeAttr("disabled");              $("#checkbox1").removeAttr("disabled");          }       });    });
$("input").prop('disabled', true); $("input").prop('disabled', false); 
  
==============================
992 at  Tue Oct 12 2021 13:27:45 GMT+0100 (GMT+01:00)
==============================
