==============================
 array minus array javascript  
==============================
let difference = arr1.filter(x => !arr2.includes(x));
function diffArray(arr1, arr2) {   return arr1     .concat(arr2)     .filter(item => !arr1.includes(item) || !arr2.includes(item)); }
  
==============================
499 at  Tue Oct 12 2021 13:26:52 GMT+0100 (GMT+01:00)
==============================
