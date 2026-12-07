==============================
 on modal close jquery  
==============================
$('#myModal').modal('toggle'); $('#myModal').modal('show'); $('#myModal').modal('hide');
$('#myModal').on('hidden.bs.modal', function () {   // do something&hellip; })
$('#registration-exams-modal').on('hidden.bs.modal', function () {   alert('close'); })
jQuery('#modal_ajax').modal('show', {backdrop: 'static', keyboard: false}); 
  
==============================
3784 at  Tue Oct 12 2021 13:32:35 GMT+0100 (GMT+01:00)
==============================
