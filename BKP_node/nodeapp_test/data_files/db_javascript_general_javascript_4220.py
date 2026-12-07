==============================
 remove first element of array javascript  
==============================
var arr = [1, 2, 3, 4];  var theRemovedElement = arr.shift(); // theRemovedElement == 1 console.log(arr); // [2, 3, 4]
pop(): Remove an item from the end of an array. push(): Add items to the end of an array. shift(): Remove an item from the beginning of an array. unshift(): Add items to the beginning of an array.
 var list = ["bar", "baz", "foo", "qux"]; list.shift()//["baz", "foo", "qux"]
const array1 = [1, 2, 3];  const firstElement = array1.shift();  console.log(array1); // expected output: Array [2, 3]  console.log(firstElement); // expected output: 1
const arr = ['foo', 'bar', 'qux', 'buz'];  arr.shift();	// 'foo' arr;			// ['bar', 'qux', 'buz']
var items = ["A", "B", "C", "D"] fruits.shift()
  
==============================
4220 at  Tue Oct 12 2021 13:33:18 GMT+0100 (GMT+01:00)
==============================
