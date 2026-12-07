==============================
 javascript check if array is empty  
==============================
if (typeof array !== 'undefined' && array.length === 0) {     // the array is defined and has no elements } 
if (array === undefined || array.length == 0) {     // array empty or does not exist } 
if (array && !array.length) {     // array is defined but has no element }
if (Array.isArray(array) && array.length) {     // array exists and is not empty }
// To safely test if the array referenced by variable &ldquo;array&rdquo; isn&rsquo;t empty:  if (array && array.length) {        // not empty   } else {     // empty  }  // Note that if &ldquo;array&rdquo; is assigned to some other object that isn&rsquo;t an array, the code will still execute the &ldquo;else&rdquo; part.  // A possible improvement to check that the object is specifically an empty array might be this:  if (array && array.constructor === Array && array.length === 0) {        // strictly an empty array  } else {     // either null, or not an array or not an empty array  } 
const isNotEmpty = arr => Array.isArray(arr) && arr.length > 0;  isNotEmpty([1, 2, 3]); // Result: true 
  
==============================
2128 at  Tue Oct 12 2021 13:29:44 GMT+0100 (GMT+01:00)
==============================
