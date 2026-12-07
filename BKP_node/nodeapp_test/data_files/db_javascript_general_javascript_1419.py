==============================
 get text selected option jquery  
==============================
$('#id').children(':selected').text();
$('#id option:selected').text()
 $("#mySelect option:selected").html();
$(".qualificationStatus option:selected").text()
I think this should be $("#yourdropdownid").children("option").filter(":selected").text() since is() returns a boolean of whether the object matches the selector or not.
  
==============================
1419 at  Tue Oct 12 2021 13:28:32 GMT+0100 (GMT+01:00)
==============================
