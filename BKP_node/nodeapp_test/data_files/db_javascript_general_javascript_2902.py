==============================
 jquery for each tr in td  
==============================
// tr is the jquery object $(tr).find('td').each (function (index, td) {   console.log(td) });  // for each tr get each td  $('#tableContent tr').each(function(index, tr) {   $(tr).find('td').each (function (index, td) {     console.log(td)   }); });
  
==============================
2902 at  Tue Oct 12 2021 13:31:03 GMT+0100 (GMT+01:00)
==============================
