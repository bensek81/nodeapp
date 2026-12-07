==============================
 jquery before form submit  
==============================
$('#myform').submit(function(event) {  	event.preventDefault(); 			// Prevents the default submit   	// your code here (not asynchronous) 	$(this).unbind('submit').submit(); 	// continue the submit unbind preventDefault })
$('#myform').submit(function() {   // your code here }); 
  
==============================
2813 at  Tue Oct 12 2021 13:30:54 GMT+0100 (GMT+01:00)
==============================
