==============================
 javascript add div before element  
==============================
var my_elem = document.getElementById('my_id');  var span = document.createElement('span');     span.innerHTML = '*';     span.className = 'asterisk';  my_elem.parentNode.insertBefore(span, my_elem);
  
==============================
2057 at  Tue Oct 12 2021 13:29:36 GMT+0100 (GMT+01:00)
==============================
