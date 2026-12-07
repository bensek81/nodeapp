==============================
 copy button value to clipboard function javascript  
==============================
//U need to have a button with the id the same as its name because it is going to be sent to the clipborad. /*Like this: */ <button onClick="SelfCopy(this.id)"  id="1">1</button> <button onClick="SelfCopy(this.id)"  id="2">2</button> <button onClick="SelfCopy(this.id)"  id="3">3</button>  function SelfCopy(copyText)   {       navigator.clipboard.writeText(copyText);       alert("You just copied this: (" + copyText + ").");   }
<head><script> function copyToCliBoard() {   var copyText = document.getElementById("myInput");   copyText.select();   copyText.setSelectionRange(0, 99999); /* For mobile devices */   document.execCommand("copy");   alert("Copied the text: " + copyText.value); } </script></head>  <body> <input type="text" value="Hello World" id="myInput"> <button onclick="copyToCliBoard()">Copy text</button> </body>
$(document).ready(function(){ 	$("#ewefmwefmp").click(function(){     //alert()       var copyText = document.getElementById("myInput");       copyText.select();       copyText.setSelectionRange(0, 99999)       document.execCommand("copy");       alert("Copied the text: " + copyText.value);          }); });
<a href="' + artworkUrl + '" onclick="copyURI(event)">Copy cover URL</a> 
  
==============================
833 at  Tue Oct 12 2021 13:27:28 GMT+0100 (GMT+01:00)
==============================
