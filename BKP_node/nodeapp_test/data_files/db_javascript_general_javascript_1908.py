==============================
 if json valide js  
==============================
function IsJsonString(str) {     try {         JSON.parse(str);     } catch (e) {         return false;     }     return true; }
Uncaught SyntaxError: Unexpected token c in JSON at position 1
  
==============================
1908 at  Tue Oct 12 2021 13:29:22 GMT+0100 (GMT+01:00)
==============================
