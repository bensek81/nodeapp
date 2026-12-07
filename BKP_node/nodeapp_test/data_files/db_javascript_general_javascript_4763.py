==============================
 xmlhttprequest response  
==============================
var xhttp = new XMLHttpRequest(); xhttp.onreadystatechange = function() {     if (this.readyState == 4 && this.status == 200) {        // Typical action to be performed when the document is ready:        document.getElementById("demo").innerHTML = xhttp.responseText;     } }; xhttp.open("GET", "filename", true); xhttp.send();
function reqListener () {   console.log(this.responseText); }  var oReq = new XMLHttpRequest(); oReq.addEventListener("load", reqListener); oReq.open("GET", "http://www.example.org/example.txt"); oReq.send();
  
==============================
4763 at  Tue Oct 12 2021 13:34:15 GMT+0100 (GMT+01:00)
==============================
