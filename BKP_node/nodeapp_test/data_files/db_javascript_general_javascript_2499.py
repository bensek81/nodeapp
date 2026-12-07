==============================
 javascript pop first element  
==============================
var arr = [1, 2, 3, 4];  var theRemovedElement = arr.shift(); // theRemovedElement == 1 console.log(arr); // [2, 3, 4]
pop(): Remove an item from the end of an array. push(): Add items to the end of an array. shift(): Remove an item from the beginning of an array. unshift(): Add items to the beginning of an array.
 var list = ["bar", "baz", "foo", "qux"]; list.shift()//["baz", "foo", "qux"]
const array1 = [1, 2, 3];  const firstElement = array1.shift();  console.log(array1); // expected output: Array [2, 3]  console.log(firstElement); // expected output: 1
let myArray = [1, 2, 3, 4, 5];  let removedElement = myArray.shift(); 
var colors = ["red", "green", "blue"]; var red=colors.shift(); //colors is now ["green","blue"];
  
==============================
2499 at  Tue Oct 12 2021 13:30:23 GMT+0100 (GMT+01:00)
==============================
