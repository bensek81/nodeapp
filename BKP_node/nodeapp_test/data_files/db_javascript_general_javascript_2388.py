==============================
 javascript how to sort nodes from dom  
==============================
var list = document.getElementById('list');  [...list.children]   .sort( (a, b) => a.getAttribute('data-date') - b.getAttribute('data-date'))   .forEach( node => list.appendChild(node));
  
==============================
2388 at  Tue Oct 12 2021 13:30:11 GMT+0100 (GMT+01:00)
==============================
