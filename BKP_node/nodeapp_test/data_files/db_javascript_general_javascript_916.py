==============================
 datatables dynamically hide columns  
==============================
const table = $('#example').DataTable();  // Get the column API object const column = table.column( 2 ); // gets 2nd column (0-indexed)   // Toggle the visibility column.visible( ! column.visible() ); // true or false
  
==============================
916 at  Tue Oct 12 2021 13:27:37 GMT+0100 (GMT+01:00)
==============================
