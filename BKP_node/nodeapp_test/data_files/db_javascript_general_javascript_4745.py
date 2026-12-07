==============================
 window resize event javascript  
==============================
//listen for window resize event  window.addEventListener('resize', function(event){      var newWidth = window.innerWidth;      var newHeight = window.innerHeight;   });
window.addEventListener("resize", () => { 		// CODE });
window.resize = event => {   // Code here };
window.addEventListener('resize', functionName); 
function resizedw(){     // Haven't resized in 100ms! }  var doit; window.onresize = function(){   clearTimeout(doit);   doit = setTimeout(resizedw, 100); }; 
  
==============================
4745 at  Tue Oct 12 2021 13:34:13 GMT+0100 (GMT+01:00)
==============================
