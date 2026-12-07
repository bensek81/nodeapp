==============================
 how to reload page on button click in javascript  
==============================
<button type="button" onClick="refreshPage()">Close</button>  <script> function refreshPage(){     window.location.reload(); }  </script> 
<button type="button" onClick="window.location.reload();">Close</button>
const reloadtButton = document.querySelector("#reload"); // Reload everything: function reload() {     reload = location.reload(); } // Event listeners for reload reloadButton.addEventListener("click", reload, false);
<button type="button" onClick="refreshPage()">Close</button>  <script> function refreshPage(){     window.location.reload(); }  </script>
document.querySelector(".again").addEventListener("click", function reload(){   reload=location.reload(); })
document.querySelector(".again").addEventListener("click", function (){   location.reload(); })
  
==============================
1797 at  Tue Oct 12 2021 13:29:10 GMT+0100 (GMT+01:00)
==============================
