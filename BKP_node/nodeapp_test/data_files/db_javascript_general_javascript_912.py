==============================
 datatable set page number  
==============================
let table = $('#example').DataTable(); let info = table.page.info().page; 
$('#table').DataTable().api().page(1).draw(false);//the page is 0-indexed
  
==============================
912 at  Tue Oct 12 2021 13:27:36 GMT+0100 (GMT+01:00)
==============================
