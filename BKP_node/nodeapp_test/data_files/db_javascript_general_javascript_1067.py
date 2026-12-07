==============================
 dropzone add download button  
==============================
myDropzone.on("success", function(file) {     var a = document.createElement('a');     a.setAttribute('href',"/uploads/" + file.fullname);     a.innerHTML = "<br>download";     file.previewTemplate.appendChild(a); });
  
==============================
1067 at  Tue Oct 12 2021 13:27:52 GMT+0100 (GMT+01:00)
==============================
