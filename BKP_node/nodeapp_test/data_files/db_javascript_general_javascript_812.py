==============================
 convert base64 string to byte array javascript  
==============================
Try this:  function _base64ToArrayBuffer(base64) {     var binary_string = window.atob(base64);     var len = binary_string.length;     var bytes = new Uint8Array(len);     for (var i = 0; i < len; i++) {         bytes[i] = binary_string.charCodeAt(i);     }     return bytes.buffer; }
  
==============================
812 at  Tue Oct 12 2021 13:27:26 GMT+0100 (GMT+01:00)
==============================
