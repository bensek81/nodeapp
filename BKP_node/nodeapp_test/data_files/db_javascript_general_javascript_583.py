==============================
 byte to gb javascript  
==============================
  function bytes_to_size(bytes) {         var sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];         if (bytes == 0) return '0 Byte';         var i = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)));         return Math.round(bytes / Math.pow(1024, i), 2) + ' ' + sizes[i];     },
  
==============================
583 at  Tue Oct 12 2021 13:27:02 GMT+0100 (GMT+01:00)
==============================
