==============================
 js truncate string with dots  
==============================
const string = "Name".slice(0, 250).concat('...'); const string2 = "Name".substring(0, 250).concat('...');
if (string.length > 25) {   string = string.substring(0, 24) + "..."; }  //or   function truncate(str, n){   return (str.length > n) ? str.substr(0, n-1) + '&hellip;' : str; };  //or with CSS  p {     white-space: nowrap;     overflow: hidden;     text-overflow: ellipsis; }  //or with replace  short = long.replace(/(.{7})..+/, "$1&hellip;");
  
==============================
3399 at  Tue Oct 12 2021 13:31:53 GMT+0100 (GMT+01:00)
==============================
