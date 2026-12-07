944

Mon Oct 04 2021 19:25:43 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript array of cumulative sum  ?

const accumulate = arr => arr.map((sum => value => sum += value)(0)); // Example accumulate([1, 2, 3, 4]);   // [1, 3, 6, 10] // 1             = 1 // 1 + 2         = 3 // 1 + 2 + 3     = 6 // 1 + 2 + 3 + 4 = 10

