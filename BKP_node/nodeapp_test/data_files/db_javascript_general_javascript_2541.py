==============================
 javascript refresh page every 30 seconds  
==============================
<script>     window.setInterval('refresh()', 10000); 	     // Call a function every 10000 milliseconds      // (OR 10 seconds).      // Refresh or reload page.     function refresh() {         window .location.reload();     } </script>
setTimeout(function() {   location.reload(); }, 30000);
  
==============================
2541 at  Tue Oct 12 2021 13:30:27 GMT+0100 (GMT+01:00)
==============================
