==============================
 iterate dict in javascript  
==============================
'use strict';  const object = {'a': 1, 'b': 2, 'c' : 3};  for (const [key, value] of Object.entries(object)) {   console.log(key, value); }
var dict = {'a': 1, 'b': 2, 'c' : 3};  for([key, val] of Object.entries(dic)) {   console.log(key, val); }
  
==============================
2005 at  Tue Oct 12 2021 13:29:31 GMT+0100 (GMT+01:00)
==============================
