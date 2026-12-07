41

Tue Oct 12 2021 12:26:04 GMT+0000 (temps universel coordonné)

 Add table row in jQuery

$('#myTable tr:last').after('<tr>...</tr><tr>...</tr>'); //OR  $('#myTable > tbody:last-child').append('<tr>...</tr><tr>...</tr>');
$('#myTable tr:last').after('<tr>...</tr>');
$('#someTableID tr:last').after('<tr><td>Some data here</td></tr>');

