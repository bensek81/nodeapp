==============================
 hide bootstrap modal jquery  
==============================
$('#myModal').on('hidden.bs.modal', function (e) {   // do something... });
$(document).ready(function(){         $(".btn").click(function(){             $("#myModal").modal('hide');         }); }); 
$(() => {   $(".btn").on('click', function(){     $("#myModal").modal('hide');   }); });
$('#myModal').modal('toggle'); $('#myModal').modal('show'); $('#myModal').modal('hide'); 
  
==============================
1502 at  Tue Oct 12 2021 13:28:41 GMT+0100 (GMT+01:00)
==============================
