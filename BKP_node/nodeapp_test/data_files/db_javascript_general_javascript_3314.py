==============================
 js random id  
==============================
var ID = function () {   // Math.random should be unique because of its seeding algorithm.   // Convert it to base 36 (numbers + letters), and grab the first 9 characters   // after the decimal.   return '_' + Math.random().toString(36).substr(2, 9); };
Math.random().toString(36).slice(2);
  
==============================
3314 at  Tue Oct 12 2021 13:31:45 GMT+0100 (GMT+01:00)
==============================
