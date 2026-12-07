==============================
 js vanilla when i remove one object it removes all of them  
==============================
// delete an element from the dom var elem = document.querySelector('#some-element'); elem.parentNode.removeChild(elem);   // keep element in dom var elem = document.querySelector('#some-element'); elem.style.display = 'none'; 
function removeItem(e) {     var target = e.target;     if(target.tagName !== 'LI') return;     target.parentNode.removeChild(target); } list.addEventListener('click', removeItem); 
  
==============================
3405 at  Tue Oct 12 2021 13:31:53 GMT+0100 (GMT+01:00)
==============================
