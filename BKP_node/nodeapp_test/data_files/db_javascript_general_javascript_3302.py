==============================
 js paste event  
==============================
const target = document.querySelector('div.target');  target.addEventListener('paste', (event) => {     let paste = (event.clipboardData || window.clipboardData).getData('text');     paste = paste.toUpperCase();       const selection = window.getSelection();     if (!selection.rangeCount) return false;     selection.deleteFromDocument();     selection.getRangeAt(0).insertNode(document.createTextNode(paste));      event.preventDefault(); }); 
  
==============================
3302 at  Tue Oct 12 2021 13:31:43 GMT+0100 (GMT+01:00)
==============================
