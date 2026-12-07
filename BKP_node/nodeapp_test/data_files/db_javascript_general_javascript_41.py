==============================
 Add table row in jQuery  
==============================
$('#myTable tr:last').after('<tr>...</tr><tr>...</tr>');  //OR  $('#myTable > tbody:last-child').append('<tr>...</tr><tr>...</tr>');
$('#myTable tr:last').after('<tr>...</tr>');
$('#someTableID tr:last').after('<tr><td>Some data here</td></tr>');
  
==============================
41 at  Tue Oct 12 2021 13:26:04 GMT+0100 (GMT+01:00)
==============================
