==============================
 click anywhere and div hide javascript  
==============================
document.addEventListener('mouseup', function(e) {   let container = document.getElementById('container');   if (!container.contains(e.target)) {     container.style.display = 'none';   } });
  
==============================
742 at  Tue Oct 12 2021 13:27:18 GMT+0100 (GMT+01:00)
==============================
