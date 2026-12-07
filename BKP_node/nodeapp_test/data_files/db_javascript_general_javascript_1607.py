==============================
 how to copy value instead of reference js  
==============================
function goclone(source) {     if (Object.prototype.toString.call(source) === '[object Array]') {         var clone = [];         for (var i=0; i<source.length; i++) {             clone[i] = goclone(source[i]);         }         return clone;     } else if (typeof(source)=="object") {         var clone = {};         for (var prop in source) {             if (source.hasOwnProperty(prop)) {                 clone[prop] = goclone(source[prop]);             }         }         return clone;     } else {         return source;     } }  var B = goclone(A); 
  
==============================
1607 at  Tue Oct 12 2021 13:28:51 GMT+0100 (GMT+01:00)
==============================
