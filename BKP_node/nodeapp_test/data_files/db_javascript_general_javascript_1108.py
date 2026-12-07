==============================
 enter event in jquery  
==============================
//jQuery detect user pressing enter  $(document).on('keypress',function(e) {      if(e.which == 13) {          alert('User pressed Enter!');      }  });
$('#textbox').keypress(function(event){ 	var keycode = (event.keyCode ? event.keyCode : event.which); 	if(keycode == '13'){ 		alert('You pressed a "enter" key in textbox'); 	} });
var e = jQuery.Event("keydown"); e.which = 13; //choose the one you want e.keyCode = 13; $("#theInputToTest").trigger(e); 
  
==============================
1108 at  Tue Oct 12 2021 13:27:56 GMT+0100 (GMT+01:00)
==============================
