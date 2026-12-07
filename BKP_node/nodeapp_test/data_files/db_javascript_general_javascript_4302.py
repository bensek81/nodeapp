==============================
 save image jpg javascript  
==============================
<a download="example.jpg" href="" onclick="downloadCanvas(this);">Download example.jpg</a> async function downloadCanvas(el) {   const imageURI = canvas.toDataURL("image/jpg");   el.href = imageURI; };
  
==============================
4302 at  Tue Oct 12 2021 13:33:26 GMT+0100 (GMT+01:00)
==============================
