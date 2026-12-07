==============================
 refresh page every second javascript  
==============================
<script>     window.setInterval('refresh()', 10000); 	     // Call a function every 10000 milliseconds      // (OR 10 seconds).      // Refresh or reload page.     function refresh() {         window .location.reload();     } </script>
setTimeout(function(){    window.location.reload(1); }, 5000);
let seconds = 1 // Repeat every 1 second. setInterval(function() { 	window.location.reload(1) },seconds/1000)
  
==============================
4155 at  Tue Oct 12 2021 13:33:12 GMT+0100 (GMT+01:00)
==============================
