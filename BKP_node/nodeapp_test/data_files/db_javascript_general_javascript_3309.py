==============================
 js push to start of array  
==============================
var colors = ["white","blue"];  colors.unshift("red"); //add red to beginning of colors  // colors = ["red","white","blue"]
let arr = [4, 5, 6]  arr.unshift(1, 2, 3) console.log(arr); // [1, 2, 3, 4, 5, 6] 
//The unshift() method adds one or more elements to the beginning of an array  //and returns the new length of the array.  const array1 = [1, 2, 3]; console.log(array1.unshift(4, 5)); // expected output: 5 console.log(array1); // expected output: Array [4, 5, 1, 2, 3]
var name = [ "john" ]; name.unshift( "charlie" ); name.unshift( "joseph", "Jane" ); console.log(name);  //Output will be [" joseph "," Jane ", " charlie ", " john "]
  
==============================
3309 at  Tue Oct 12 2021 13:31:44 GMT+0100 (GMT+01:00)
==============================
