==============================
 how to reload a page in javascript  
==============================
window.location.reload();
BY LOVE window.location.reload();
location.reload();
//with no cache document.location.reload(true);  //else  document.location.reload();
<script type="text/javascript">     function autoRefreshPage()     {         window.location = window.location.href;     }     setInterval('autoRefreshPage()', 10000); </script>
location.reload(); Works like refresh button.
  
==============================
1796 at  Tue Oct 12 2021 13:29:10 GMT+0100 (GMT+01:00)
==============================
