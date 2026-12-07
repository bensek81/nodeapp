==============================
 datatable columns with nullable fields ajax  
==============================
$('#table-id').DataTable({   ajax:  {     url: 'https://someurl/endpoint',     type: "GET",     dataSrc: ''   },   columns: [     {       defaultContent: 'NA',       data: 'data_field_name'     }   ] });
  
==============================
910 at  Tue Oct 12 2021 13:27:36 GMT+0100 (GMT+01:00)
==============================
