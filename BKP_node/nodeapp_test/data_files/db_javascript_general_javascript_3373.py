==============================
 js stop form submit  
==============================
<button type="submit" onclick="submitButtonClick(event)">Submit</button> <script> function submitButtonClick(event) { 		event.preventDefault(); 		//other stuff you want to do instead... }  </script>
<form name="foo" onsubmit="return false">
  
==============================
3373 at  Tue Oct 12 2021 13:31:50 GMT+0100 (GMT+01:00)
==============================
