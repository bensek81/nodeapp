==============================
 js fullscreen  
==============================
//creating a button and linking it to bClicked() document.onload=()=>{   let b = documentbody.createElement("button");   b.onclick = bClicked; }  function bClicked(){   //yourID is the id of element that you want to fullscreen    document.getElementByID("yourID").requestFullscreen(); }  //to exit fullscreen document.exitFullscreen();
  
==============================
3209 at  Tue Oct 12 2021 13:31:34 GMT+0100 (GMT+01:00)
==============================
