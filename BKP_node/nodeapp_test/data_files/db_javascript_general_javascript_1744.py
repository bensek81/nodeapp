==============================
 how to loop trough an object java script  
==============================
Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );
// Looping through arrays created from Object.keys const keys = Object.keys(fruits) for (const key of keys) {   console.log(key) }  // Results: // apple // orange // pear 
const fruits = {   apple: 28,   orange: 17,   pear: 54, }  const keys = Object.keys(fruits) console.log(keys) // [apple, orange, pear] 
const fruits = {   apple: 28,   orange: 17,   pear: 54, }  const values = Object.values(fruits) console.log(values) // [28, 17, 54] 
  
==============================
1744 at  Tue Oct 12 2021 13:29:04 GMT+0100 (GMT+01:00)
==============================
