==============================
 send data in datatable ajax  
==============================
$('#datatable').DataTable({         order: [],         responsive: true,         autoWidth: false,         processing: true,         serverSide: true,         ajax: {             url: AJAX_URL,             data(d) {                 d.parameter_name_1 = 'value';               	d.parameter_name_2 = 'value';             }         },         columns: [           {           ---}         ] });
  
==============================
4346 at  Tue Oct 12 2021 13:33:31 GMT+0100 (GMT+01:00)
==============================
