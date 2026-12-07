==============================
 button style in jquery datatable  
==============================
$(document).ready(function() {     $('#example').DataTable( {         dom: 'Bfrtip',         buttons: [             {                 extend:    'copyHtml5',                 text:      '<i class="fa fa-files-o"></i>',                 titleAttr: 'Copy'             },             {                 extend:    'excelHtml5',                 text:      '<i class="fa fa-file-excel-o"></i>',                 titleAttr: 'Excel'             },             {                 extend:    'csvHtml5',                 text:      '<i class="fa fa-file-text-o"></i>',                 titleAttr: 'CSV'             },             {                 extend:    'pdfHtml5',                 text:      '<i class="fa fa-file-pdf-o"></i>',                 titleAttr: 'PDF'             }         ]     } ); } ); 
  
==============================
582 at  Tue Oct 12 2021 13:27:02 GMT+0100 (GMT+01:00)
==============================
