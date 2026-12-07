==============================
 close modal jquery  
==============================
$('#myModal').modal('toggle'); $('#myModal').modal('show'); $('#myModal').modal('hide');
$('#modal').modal('hide');
$(document).ready(function(){         // Open modal on page load         $("#myModal").modal('show');           // Close modal on button click         $(".btn").click(function(){             $("#myModal").modal('hide');         });     });
$('#myModal').on('hidden.bs.modal', function () {   // do something&hellip; })
jQuery('#modal_ajax').modal('show', {backdrop: 'static', keyboard: false}); 
$('#myModal').on('hidden.bs.modal', function () {   // do something&hellip; }) 
  
==============================
748 at  Tue Oct 12 2021 13:27:19 GMT+0100 (GMT+01:00)
==============================
