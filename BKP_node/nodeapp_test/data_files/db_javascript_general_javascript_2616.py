==============================
 javascript save table as excel  
==============================
     <button  type="button" id="export" onclick="exportTableToExcel('tblData')">Export List</button>  <script>     function exportTableToExcel(tableID, filename = '') {         var downloadLink;         var dataType = 'application/vnd.ms-excel';         var tableSelect = document.getElementById(tableID);         var tableHTML = tableSelect.outerHTML.replace(/ /g, ' ');          // Specify file name         filename = filename ? filename + '.xls' : 'excel_data.xls';          // Create download link element         downloadLink = document.createElement("a");          document.body.appendChild(downloadLink);          if (navigator.msSaveOrOpenBlob) {             var blob = new Blob(['\ufeff', tableHTML], {                 type: dataType             });             navigator.msSaveOrOpenBlob(blob, filename);         } else {             // Create a link to the file             downloadLink.href = 'data:' + dataType + ', ' + tableHTML;             // Setting the file name             downloadLink.download = filename;              //triggering the function             downloadLink.click();         }     } </script>
  
==============================
2616 at  Tue Oct 12 2021 13:30:35 GMT+0100 (GMT+01:00)
==============================
