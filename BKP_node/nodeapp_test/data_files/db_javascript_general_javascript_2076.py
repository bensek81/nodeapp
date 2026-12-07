==============================
 javascript array of cumulative sum  
==============================
const accumulate = arr => arr.map((sum => value => sum += value)(0));  // Example accumulate([1, 2, 3, 4]);   // [1, 3, 6, 10] // 1             = 1 // 1 + 2         = 3 // 1 + 2 + 3     = 6 // 1 + 2 + 3 + 4 = 10
  
==============================
2076 at  Tue Oct 12 2021 13:29:38 GMT+0100 (GMT+01:00)
==============================
