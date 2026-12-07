==============================
 javascript supprimer élément tableau  
==============================
document.getElementById("myTable").deleteRow(0); 		// First row document.getElementById("myTable").deleteRow(-1);		// Last row   function deleteRow(r) {   var i = r.parentNode.parentNode.rowIndex;   document.getElementById("myTable").deleteRow(i); }
  
==============================
2701 at  Tue Oct 12 2021 13:30:43 GMT+0100 (GMT+01:00)
==============================
