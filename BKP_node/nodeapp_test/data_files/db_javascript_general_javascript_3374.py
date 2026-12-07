==============================
 js stop form submit on enter  
==============================
<button type="submit" onclick="submitButtonClick(event)">Submit</button> <script> function submitButtonClick(event) { 		event.preventDefault(); 		//other stuff you want to do instead... }  </script>
<form ... onkeydown="return event.key != 'Enter';">
  
==============================
3374 at  Tue Oct 12 2021 13:31:50 GMT+0100 (GMT+01:00)
==============================
