==============================
 javascript removing item from array  
==============================
var colors = ["red","blue","car","green"];  var carIndex = colors.indexOf("car");//get  "car" index  //remove car from the colors array  colors.splice(carIndex, 1); // colors = ["red","blue","green"]
// Remove single item function removeItemOnce(arr, value) {    var index = arr.indexOf(value);    if (index > -1) {       arr.splice(index, 1);    }    return arr; }  // Remove all items function removeItemAll(arr, value) {    var i = 0;    while (i < arr.length) {       if (arr[i] === value) {          arr.splice(i, 1);       } else {          ++i;       }    }    return arr; }  // Usage console.log(removeItemOnce([2, 5, 9, 1, 5, 8, 5], 5)); console.log(removeItemAll([2, 5, 9, 1, 5, 8, 5], 5));
var myArray = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];  //removing element using splice method --  //arr.splice(index of the item to be removed, number of elements to be removed) //Here lets remove Sunday -- index 0 and Monday -- index 1   myArray.splice(0,2)  //using filter method let itemToBeRemoved = ["Sunday", "Monday"] var filteredArray = myArray.filter(item => !itemToBeRemoved.includes(item))
let numbers = [1,2,3,4]  // to remove last element let lastElem = numbers.pop()  // to remove first element let firstElem = numbers.shift()  // both these methods modify array while returning the removed element
let numbers = [1,2,3,4]  // to remove last element let last_num = numbers.pop(); // numbers will now be [1,2,3]  // to remove first element let first_num = numbers.shift(); //numbers will now be [2,3]  // to remove at an index let number_index = 1 let index_num = numbers.splice(number_index,1); //removes 1 element at index 1 //numbers will now be [2]  //these methods will modify the numbers array and return the removed element
  
==============================
2584 at  Tue Oct 12 2021 13:30:31 GMT+0100 (GMT+01:00)
==============================
