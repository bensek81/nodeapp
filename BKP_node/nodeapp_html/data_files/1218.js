1218

Mon Oct 04 2021 19:26:26 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript supprimer élément tableau  ?

document.getElementById("myTable").deleteRow(0); // First row document.getElementById("myTable").deleteRow(-1);		// Last row   function deleteRow(r) {   var i = r.parentNode.parentNode.rowIndex;   document.getElementById("myTable").deleteRow(i); }

