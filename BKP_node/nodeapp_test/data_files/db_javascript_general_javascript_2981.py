==============================
 jquery on modal show  
==============================
$('#myModal').modal('toggle'); $('#myModal').modal('show'); $('#myModal').modal('hide');
$(window).on('shown.bs.modal', function() {      $('#code').modal('show');     alert('shown'); });
.ui-dialog { z-index: 1100 !important ;}
<!-- Modal HTML embedded directly into document --> <div id="ex1" class="modal">   <p>Thanks for clicking. That felt good.</p>   <a href="#" rel="modal:close">Close</a> </div>  <!-- Link to open the modal --> <p><a href="#ex1" rel="modal:open">Open Modal</a></p>
Open bootstrap modal by jQuery
  
==============================
2981 at  Tue Oct 12 2021 13:31:11 GMT+0100 (GMT+01:00)
==============================
