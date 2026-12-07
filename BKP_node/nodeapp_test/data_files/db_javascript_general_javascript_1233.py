==============================
 first remove active class from classlist and append to current element using javascript  
==============================
function myFunction(e) {   if (document.querySelector('#navList a.active') !== null) {     document.querySelector('#navList a.active').classList.remove('active');   }   e.target.className = "active"; }
  
==============================
1233 at  Tue Oct 12 2021 13:28:13 GMT+0100 (GMT+01:00)
==============================
