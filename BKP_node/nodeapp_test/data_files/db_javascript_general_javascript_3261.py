==============================
 js is object empty  
==============================
function isObjectEmpty(obj) {      return Object.keys(obj).length === 0;  }
function isEmptyObject(obj) {     return !Object.keys(obj).length; }
const empty = {}; /* -------------------------   Plain JS for Newer Browser ----------------------------*/ Object.keys(empty).length === 0 && empty.constructor === Object // true /* -------------------------   Lodash for Older Browser ----------------------------*/ _.isEmpty(empty) // true
if(Object.keys(obj).length === 0) {  }
> !!Object.keys(obj).length;
// because Object.entries(new Date()).length === 0; // we have to do some additional check Object.entries(obj).length === 0 && obj.constructor === Object
  
==============================
3261 at  Tue Oct 12 2021 13:31:39 GMT+0100 (GMT+01:00)
==============================
