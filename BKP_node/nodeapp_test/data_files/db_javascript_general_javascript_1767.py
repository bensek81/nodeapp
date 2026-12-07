==============================
 how to modify a json file in javascript without node.js  
==============================
function download(filename, text) {   var element = document.createElement('a');   element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));   element.setAttribute('download', filename);    element.style.display = 'none';   document.body.appendChild(element);    element.click();    document.body.removeChild(element); }  // Start file download. download("hello.txt","This is the content of my file :)"); 
  
==============================
1767 at  Tue Oct 12 2021 13:29:07 GMT+0100 (GMT+01:00)
==============================
