==============================
 js encode to &  
==============================
function encodeToAmp(text) {   var el = document.createElement("div");      el.textContent = text;   el.innerText = text;   return el.innerHTML; }  encodeToAmp('&;\'><"')  //  =>  &amp;;'&gt;&lt;"
  
==============================
3181 at  Tue Oct 12 2021 13:31:31 GMT+0100 (GMT+01:00)
==============================
