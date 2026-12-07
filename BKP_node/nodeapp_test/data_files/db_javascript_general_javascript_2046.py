==============================
 javascript Count the occurrences of a value in an array  
==============================
const countOccurrences = (arr, val) => arr.reduce((a, v) => (v === val ? a + 1 : a), 0);  // Examples countOccurrences([2, 1, 3, 3, 2, 3], 2);                // 2 countOccurrences(['a', 'b', 'a', 'c', 'a', 'b'], 'a');  // 3
  
==============================
2046 at  Tue Oct 12 2021 13:29:35 GMT+0100 (GMT+01:00)
==============================
