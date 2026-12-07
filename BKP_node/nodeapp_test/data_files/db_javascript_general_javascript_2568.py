==============================
 javascript remove first element from array  
==============================
var arr = [1, 2, 3, 4];  var theRemovedElement = arr.shift(); // theRemovedElement == 1 console.log(arr); // [2, 3, 4]
pop(): Remove an item from the end of an array. push(): Add items to the end of an array. shift(): Remove an item from the beginning of an array. unshift(): Add items to the beginning of an array.
 var list = ["bar", "baz", "foo", "qux"]; list.shift()//["baz", "foo", "qux"]
const array1 = [1, 2, 3];  const firstElement = array1.shift();  console.log(array1); // expected output: Array [2, 3]  console.log(firstElement); // expected output: 1
// remove the first element with shift let flowers = ["Rose", "Lily", "Tulip", "Orchid"];  // assigning shift to a variable is not needed if // you don't need the first element any longer let removedFlowers = flowers.shift();  console.log(flowers); // ["Lily", "Tulip", "Orchid"] console.log(removedFlowers); // "Rose"
let numbers = ["I'm Not A Number!", 1, 2, 3]; numbers.shift();
  
==============================
2568 at  Tue Oct 12 2021 13:30:30 GMT+0100 (GMT+01:00)
==============================
