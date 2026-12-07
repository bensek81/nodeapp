==============================
 Use Recursion to Create a Range of Numbers  
==============================
function rangeOfNumbers(startNum, endNum) {   if (endNum - startNum === 0) {     return [startNum];   } else {     var numbers = rangeOfNumbers(startNum, endNum - 1);     numbers.push(endNum);     return numbers;   } }
__code-examples__javascript__Use_Recursion_to_Create_a_Range_of_Numbers__?
function rangeOfNumbers(startNum, endNum) {   if (endNum - startNum === 0) {     return [startNum];   } else {     var numbers = rangeOfNumbers(startNum, endNum - 1);     numbers.push(endNum);     return numbers;   } }
  
==============================
288 at  Tue Oct 12 2021 13:26:31 GMT+0100 (GMT+01:00)
==============================
