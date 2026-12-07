==============================
 javascript text to clipboard  
==============================
function copyToClipboard(text) {    const elem = document.createElement('textarea');    elem.value = text;    document.body.appendChild(elem);    elem.select();    document.execCommand('copy');    document.body.removeChild(elem); }
function copy() {   var copyText = document.querySelector("#input");   copyText.select();   document.execCommand("copy"); }  document.querySelector("#copy").addEventListener("click", copy);
$(document).ready(function(){ 	$("#ewefmwefmp").click(function(){     //alert()       var copyText = document.getElementById("myInput");       copyText.select();       copyText.setSelectionRange(0, 99999)       document.execCommand("copy");       alert("Copied the text: " + copyText.value);          }); });
  
==============================
2705 at  Tue Oct 12 2021 13:30:43 GMT+0100 (GMT+01:00)
==============================
