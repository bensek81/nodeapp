==============================
 js is json  
==============================
var isJsonParsable = string => {     try {         JSON.parse(string);     } catch (e) {         return false;     }     return true; }
function IsJsonString(str) {     try {         JSON.parse(str);     } catch (e) {         return false;     }     return true; }
function isJson(str) {             try {                 return JSON.parse(str);             } catch (e) {                 return false;             }         }
  
==============================
3260 at  Tue Oct 12 2021 13:31:39 GMT+0100 (GMT+01:00)
==============================
