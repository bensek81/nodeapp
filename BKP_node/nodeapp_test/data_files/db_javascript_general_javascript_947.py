==============================
 delete elment javascript after fade out  
==============================
function removeFadeOut( el, speed ) {     var seconds = speed/1000;     el.style.transition = "opacity "+seconds+"s ease";      el.style.opacity = 0;     setTimeout(function() {         el.parentNode.removeChild(el);     }, speed); }  removeFadeOut(document.getElementById('test'), 2000); 
  
==============================
947 at  Tue Oct 12 2021 13:27:40 GMT+0100 (GMT+01:00)
==============================
