==============================
 javascript remove duplicate in arrays  
==============================
// 1. filter() function removeDuplicates(array) {   return array.filter((a, b) => array.indexOf(a) === b) }; // 2. forEach() function removeDuplicates(array) {   let x = {};   array.forEach(function(i) {     if(!x[i]) {       x[i] = true     }   })   return Object.keys(x) }; // 3. Set function removeDuplicates(array) {   array.splice(0, array.length, ...(new Set(array))) }; // 4. map() function removeDuplicates(array) {   let a = []   array.map(x =>      if(!a.includes(x) {       a.push(x)     })   return a }; /THIS SITE/ "https://dev.to/mshin1995/back-to-basics-removing-duplicates-from-an-array-55he#comments"
  
==============================
2562 at  Tue Oct 12 2021 13:30:29 GMT+0100 (GMT+01:00)
==============================
