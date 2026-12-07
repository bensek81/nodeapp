==============================
 datatables change width of columns  
==============================
$('#example').dataTable( {   "autoWidth": false, // might need this   "columns": [     { "width": "20%" },     null, // automatically calculates     null  // remaining width   ] } );
columnDefs: [             { width: 200, targets: 0 }         ],
table.display {   margin: 0 auto;   width: 100%;   clear: both;   border-collapse: collapse;   table-layout: fixed;         // add this    word-wrap:break-word;        // add this  } 
  
==============================
914 at  Tue Oct 12 2021 13:27:37 GMT+0100 (GMT+01:00)
==============================
