==============================
 how to take an element out of an array in javascript  
==============================
var data = [1, 2, 3];  // remove a specific value // splice(starting index, how many values to remove); data = data.splice(1, 1); // data = [1, 3];  // remove last element data = data.pop(); // data = [1, 2];
var array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]; var filtered = array.filter(function(value, index, arr){     return value > 5; }); //filtered => [6, 7, 8, 9] //array => [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
// remove element at certain index without changing original let arr = [0,1,2,3,4,5] let newArr = [...arr] newArr.splice(1,1)//remove 1 element from index 1 console.log(arr) // [0,1,2,3,4,5] console.log(newArr)// [0,2,3,4,5]
  
==============================
1850 at  Tue Oct 12 2021 13:29:15 GMT+0100 (GMT+01:00)
==============================
