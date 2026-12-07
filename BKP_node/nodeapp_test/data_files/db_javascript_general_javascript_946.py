==============================
 delete duplicates array of strings Javascript  
==============================
const names = ['John', 'Paul', 'George', 'Ringo', 'John'];  let unique = [...new Set(names)]; console.log(unique); // 'John', 'Paul', 'George', 'Ringo'
const names = ['John', 'Paul', 'George', 'Ringo', 'John'];  let unique = [...new Set(names)]; console.log(unique); // 'John', 'Paul', 'George', 'Ringo' 
const names = ['John', 'Paul', 'George', 'Ringo', 'John'];  function removeDups(names) {   let unique = {};   names.forEach(function(i) {     if(!unique[i]) {       unique[i] = true;     }   });   return Object.keys(unique); }  removeDups(names); // // 'John', 'Paul', 'George', 'Ringo'
const arr = [1, 2, [3, 4]];  // To flat single level array arr.flat(); // is equivalent to arr.reduce((acc, val) => acc.concat(val), []); // [1, 2, 3, 4]  // or with decomposition syntax const flattened = arr => [].concat(...arr); 
  
==============================
946 at  Tue Oct 12 2021 13:27:40 GMT+0100 (GMT+01:00)
==============================
