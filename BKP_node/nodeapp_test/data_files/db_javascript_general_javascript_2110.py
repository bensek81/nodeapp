==============================
 javascript change button text onclick  
==============================
<!DOCTYPE html> <html> <body>  <button id="demo" onclick="myFunction()">Click me to change my HTML content (innerHTML).</button>  <script> function myFunction() {   document.getElementById("demo").innerHTML = "Paragraph changed!"; } </script>  </body> </html>  
<button id="buttonName">Old Text</button> <script>document.getElementById('buttonName').innerText = 'New Text';</script>
var btn = document.getElementById("mybtn"); btn.value = 'my value'; // will just add a hidden value btn.innerHTML = 'my text'; 
<input type="button" value="Button Text" id="myButton1"></input> 
  
==============================
2110 at  Tue Oct 12 2021 13:29:42 GMT+0100 (GMT+01:00)
==============================
