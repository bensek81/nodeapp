==============================
 how to trigger events when the document loads in js  
==============================
document.addEventListener("DOMContentLoaded", ready); function ready() {     alert('DOM is ready');      // image is not yet loaded (unless it was cached), so the size is 0x0     alert(`Image size: ${img.offsetWidth}x${img.offsetHeight}`); }
  
==============================
1854 at  Tue Oct 12 2021 13:29:15 GMT+0100 (GMT+01:00)
==============================
