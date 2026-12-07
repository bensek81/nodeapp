==============================
 array remove element js  
==============================
var colors = ["red","blue","car","green"];  var carIndex = colors.indexOf("car");//get  "car" index  //remove car from the colors array  colors.splice(carIndex, 1); // colors = ["red","blue","green"]
let value = 3  let arr = [1, 2, 3, 4, 5, 3]  arr = arr.filter(item => item !== value)  console.log(arr) // [ 1, 2, 4, 5 ]
var myArray = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];  //removing element using splice method --  //arr.splice(index of the item to be removed, number of elements to be removed) //Here lets remove Sunday -- index 0 and Monday -- index 1   myArray.splice(0,2)  //using filter method let itemToBeRemoved = ["Sunday", "Monday"] var filteredArray = myArray.filter(item => !itemToBeRemoved.includes(item))
const cars = ['farrari', 'Ice Cream'/* It is not an car */, 'tata', 'BMW']  //to remove a specific element cars.splice(colors.indexOf('Ice Cream'), 1);  //to remove the last element cars.pop();
let originalArray = [1, 2, 3, 4, 5];  let filteredArray = originalArray.filter((value, index) => index !== 2);
// remove element at certain index without changing original let arr = [0,1,2,3,4,5] let newArr = [...arr] newArr.splice(1,1)//remove 1 element from index 1 console.log(arr) // [0,1,2,3,4,5] console.log(newArr)// [0,2,3,4,5]
  
==============================
502 at  Tue Oct 12 2021 13:26:53 GMT+0100 (GMT+01:00)
==============================
