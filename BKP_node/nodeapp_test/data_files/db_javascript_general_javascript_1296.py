==============================
 fullscreen mode javascript  
==============================
//creating a button and linking it to bClicked() document.onload=()=>{   let b = documentbody.createElement("button");   b.onclick = bClicked; }  function bClicked(){   //yourID is the id of element that you want to fullscreen    document.getElementByID("yourID").requestFullscreen(); }  //to exit fullscreen document.exitFullscreen();
  
==============================
1296 at  Tue Oct 12 2021 13:28:19 GMT+0100 (GMT+01:00)
==============================
