==============================
 copy text to clipboard javascript  
==============================
function copyToClipboard(text) {    const elem = document.createElement('textarea');    elem.value = text;    document.body.appendChild(elem);    elem.select();    document.execCommand('copy');    document.body.removeChild(elem); }
//As simple as this navigator.clipboard.writeText("Hello World");
function copy() {   var copyText = document.querySelector("#input");   copyText.select();   document.execCommand("copy"); }  document.querySelector("#copy").addEventListener("click", copy);
<head><script> function copyToCliBoard() {   var copyText = document.getElementById("myInput");   copyText.select();   copyText.setSelectionRange(0, 99999); /* For mobile devices */   document.execCommand("copy");   alert("Copied the text: " + copyText.value); } </script></head>  <body> <input type="text" value="Hello World" id="myInput"> <button onclick="copyToCliBoard()">Copy text</button> </body>
<html>   <input type="text" value="Hello world"(Can be of your choice) id="myInput"(id is the name of the text, you can change it later) <button onclick="Hello()">Copy Text</button>  <script>   function Hello() {   var copyText = document.getElementById('myInput')   copyText.select();   document.execCommand('copy')   console.log('Copied Text') } </script>
<script> function copyToClipboard(element) {   var $temp = $("<input>");   $("body").append($temp);   $temp.val($(element).text()).select();   document.execCommand("copy");   $temp.remove(); } </script>  <p id="text">Hello</p> <button onclick="copyToClipboard('#text')"></button>
  
==============================
835 at  Tue Oct 12 2021 13:27:28 GMT+0100 (GMT+01:00)
==============================
