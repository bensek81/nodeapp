==============================
 bubble sort javascript  
==============================
bubbleSort(Array) {     let len = Array.length;     for (let i = 0; i < len; i++) { //you can also use "for in", so you don't need the variable "len"         for (let j = 0; j < len; j++) {             if (Array[j] > Array[j + 1]) {                 let tmp = Array[j];                 Array[j] = Array[j + 1];                 Array[j + 1] = tmp;             }         }     }     return Array; };
const bubbleSort = array => {   const arr = Array.from(array); // avoid side effects   for (let i = 1; i < arr.length; i++) {     for (let j = 0; j < arr.length - i; j++) { // starts up to length - 1       if (arr[j] > arr[j + 1]) {         [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];       }     }   }   return arr; };  console.log(bubbleSort([4, 9, 2, 1, 5])); 
const bubbleSort = (arr) => {   for (let i = 0; i < arr.length; i++) {     for (let j = 0; j < arr.length - i; j++) {       if (arr[j] > arr[j + 1]) {         let tmp = arr[j];         arr[j] = arr[j + 1];         arr[j + 1] = tmp;       }     }   }   return arr; }
function BubbleSort(arr) {       const sortedArray = Array.from(arr);       let swap;       do {         swap = false;         for (let i = 1; i < sortedArray.length; ++i) {           if (sortedArray[i - 1] > sortedArray[i]) {             [sortedArray[i], sortedArray[i - 1]] = [sortedArray[i - 1], sortedArray[i]];             swap = true;           }         }       } while (swap)       return sortedArray;     }      console.log(BubbleSort([7,99,1,88,34,2,90,7]));
function bubblesort(array) {     len = array.length;      for (let i = 0; i < len; i++) {         for (let j = 0; j < len - i; j++) {             let a = array[j];             if (a != array[-1]) {                 var b = array[j + 1];                 if (a > b) {                     array[j] = b;                     array[j + 1] = a;                 }             }         }     } }  let array = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]; bubblesort(array); console.log(array)
function bubbleSort(array) {   const len = array.length;   const retArray = array;   for (let i = 0; i < len; i++) {     for (let j = 0; j < len - i; j++) {       const a = array[j];       if (a !== array[-1]) {         const b = array[j + 1];         if (a > b) {           retArray[j] = b;           retArray[j + 1] = a;         }       }     }   }   return retArray; } bubbleSort([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
  
==============================
576 at  Tue Oct 12 2021 13:27:00 GMT+0100 (GMT+01:00)
==============================
