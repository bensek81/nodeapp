==============================
 create button inside td tag javascript  
==============================
var btn = document.createElement('input'); btn.type = "button"; btn.className = "btn"; btn.value = entry.email; btn.onclick = (function(entry) {return function() {chooseUser(entry);}})(entry); td.appendChild(btn);
  
==============================
860 at  Tue Oct 12 2021 13:27:31 GMT+0100 (GMT+01:00)
==============================
