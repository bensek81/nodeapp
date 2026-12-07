==============================
 save things javascript  
==============================
let a = document.createElement('a'); a.href = "data:application/octet-stream,"+encodeURIComponent('"My DATA"'); a.download = 'myFile.json'; a.click(); // we not add 'a' to DOM so no need to remove
  
==============================
4307 at  Tue Oct 12 2021 13:33:27 GMT+0100 (GMT+01:00)
==============================
