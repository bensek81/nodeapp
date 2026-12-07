==============================
 jquery datatable disable sorting on specific columns  
==============================
jquery datatable disable sorting on specific columns  "columnDefs": [     { "orderable": false, "targets": 2 }   ]  JSFiddle Here  <!--Script.js--> $('#table').DataTable( { "columnDefs": [     { "orderable": false, "targets": 2 }   ]   }); <script src="https://code.jquery.com/jquery-1.12.4.js"></script> <script src="https://cdn.datatables.net/1.10.16/js/jquery.dataTables.min.js"></script> <link href="https://cdn.datatables.net/1.10.16/css/jquery.dataTables.min.css" rel="stylesheet"/>  <table class="table table-striped table-bordered post-list-table" id="table" >   <thead>                           <tr>       <th>Title</th>       <th>Created At</th>       <th>Action</th>     </tr>   </thead> </table>
  
==============================
2867 at  Tue Oct 12 2021 13:30:59 GMT+0100 (GMT+01:00)
==============================
