==============================
 javascript reload  
==============================
window.location.reload();
location.reload();
//with no cache document.location.reload(true);  //else  document.location.reload();
<script type="text/javascript">     function autoRefreshPage()     {         window.location = window.location.href;     }     setInterval('autoRefreshPage()', 10000); </script>
location.reload(); Works like refresh button.
location.reload(): 
  
==============================
2552 at  Tue Oct 12 2021 13:30:28 GMT+0100 (GMT+01:00)
==============================
