==============================
 sanitise string js  
==============================
function sanitizeString(str){     str = str.replace(/[^a-z0-9&aacute;&eacute;&iacute;&oacute;&uacute;&ntilde;&uuml; \.,_-]/gim,"");     return str.trim(); }
  
==============================
4298 at  Tue Oct 12 2021 13:33:26 GMT+0100 (GMT+01:00)
==============================
