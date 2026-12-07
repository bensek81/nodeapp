==============================
 before send ajax loading  
==============================
$("#loading").ajaxStart(function(){    $(this).show();  });  $("#loading").ajaxComplete(function(){    $(this).hide();  }); 
$.ajax({    url : dle_root + 'engine/ajax/fast.php',    data: { text: response, action: action },    beforeSend: function(){      $("#loading").show();    },    complete: function(){      $("#loading").hide();    },    success:  function (data) {         if (data == 'ok') {             DLEalert(dle_p_send_ok, dle_info);         }         else { DLEalert(data, dle_info); }     });  }); 
  
==============================
545 at  Tue Oct 12 2021 13:26:57 GMT+0100 (GMT+01:00)
==============================
