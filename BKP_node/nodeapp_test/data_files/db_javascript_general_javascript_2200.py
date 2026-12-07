==============================
 javascript cut string if too long  
==============================
if (string.length > 25) {   string = string.substring(0, 24) + "..."; }  //or   function truncate(str, n){   return (str.length > n) ? str.substr(0, n-1) + '&hellip;' : str; };  //or with CSS  p {     white-space: nowrap;     overflow: hidden;     text-overflow: ellipsis; }  //or with replace  short = long.replace(/(.{7})..+/, "$1&hellip;");
  
==============================
2200 at  Tue Oct 12 2021 13:29:51 GMT+0100 (GMT+01:00)
==============================
