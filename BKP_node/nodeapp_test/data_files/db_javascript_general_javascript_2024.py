==============================
 jQuery refresh page  
==============================
$('#myElement').click(function() {      location.reload();  });
header("Refresh:0");
location.reload();
// reload page from cache: location.reload(); // reload page from server: location.reload(true);
$("#mydiv").load(location.href + " #mydiv");  //this is actualy not so nice but it does the job.  
$('#something').click(function() {     location.reload(); });
  
==============================
2024 at  Tue Oct 12 2021 13:29:33 GMT+0100 (GMT+01:00)
==============================
