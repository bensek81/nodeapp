==============================
 js test if string  
==============================
function isString(value) { 	return typeof value === 'string' || value instanceof String; }  isString(''); // true isString(1); // false isString({}); // false isString([]); // false isString(new String('teste')) // true 
if (typeof string === 'string') { /* code */ };
  
==============================
3390 at  Tue Oct 12 2021 13:31:52 GMT+0100 (GMT+01:00)
==============================
