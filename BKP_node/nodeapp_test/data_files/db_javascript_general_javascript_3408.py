==============================
 js watch window resize  
==============================
window.addEventListener('resize', updateDevice)
function resizedw(){     // Haven't resized in 100ms! }  var doit; window.onresize = function(){   clearTimeout(doit);   doit = setTimeout(resizedw, 100); }; 
  
==============================
3408 at  Tue Oct 12 2021 13:31:54 GMT+0100 (GMT+01:00)
==============================
