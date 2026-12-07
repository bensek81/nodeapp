==============================
 javascript print numbers in the given range  
==============================
const range = (min, max) => [...Array(max - min + 1).keys()].map(i => i + min); //or const range = (min, max) => Array.from({ length: max - min + 1 }, (_, i) => min + i);  range(5, 10);   // [5, 6, 7, 8, 9, 10]
  
==============================
2502 at  Tue Oct 12 2021 13:30:23 GMT+0100 (GMT+01:00)
==============================
