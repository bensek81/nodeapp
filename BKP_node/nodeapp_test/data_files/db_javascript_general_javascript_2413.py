==============================
 javascript iterate object key values  
==============================
'use strict'; // ECMAScript 2017 const object = {'a': 1, 'b': 2, 'c' : 3}; for (const [key, value] of Object.entries(object)) {   console.log(key, value); }
Object.entries(obj).forEach(([key, value]) => { 	console.log(key, value); });
for (const [key, value] of Object.entries(object1)) {   console.log(`${key}: ${value}`); } 
  
==============================
2413 at  Tue Oct 12 2021 13:30:14 GMT+0100 (GMT+01:00)
==============================
