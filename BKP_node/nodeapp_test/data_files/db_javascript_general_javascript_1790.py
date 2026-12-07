==============================
 how to read a firebase txt file  
==============================
const ref = this.storage.ref('array.txt'); ref.getDownloadURL().subscribe(data => {   fetch(data)   .then(function(response) {     response.text().then(function(text) {       console.log(text);     });   }); }); 
  
==============================
1790 at  Tue Oct 12 2021 13:29:09 GMT+0100 (GMT+01:00)
==============================
