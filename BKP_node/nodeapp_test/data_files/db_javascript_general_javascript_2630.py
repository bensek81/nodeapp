==============================
 javascript selection sort  
==============================
const selectionSort = array => {   const arr = Array.from(array); // avoid side effects   for (let i = 0; i < arr.length - 1; i++) {     let minPos = i;     for (let j = i + 1; j < arr.length; j++) {       if (arr[j] < arr[minPos]) {         minPos = j;       }     }     if (i !== minPos) {       [arr[i], arr[minPos]] = [arr[minPos], arr[i]];     }   }   return arr; };  console.log(selectionSort([4, 9, 2, 1, 5])); 
let selectionSort = (arr) => {     let len = arr.length;     for (let i = 0; i < len; i++) {         let min = i;         for (let j = i + 1; j < len; j++) {             if (arr[min] > arr[j]) {                 min = j;             }         }         if (min !== i) {             let tmp = arr[i];             arr[i] = arr[min];             arr[min] = tmp;         }     }     return arr; }
  
==============================
2630 at  Tue Oct 12 2021 13:30:36 GMT+0100 (GMT+01:00)
==============================
