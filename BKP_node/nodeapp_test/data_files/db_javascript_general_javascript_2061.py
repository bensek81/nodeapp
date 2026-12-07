==============================
 javascript add new array element to start of array  
==============================
var colors = ["white","blue"];  colors.unshift("red"); //add red to beginning of colors  // colors = ["red","white","blue"]
// Use unshift method if you don't mind mutating issue // If you want to avoid mutating issue const array = [3, 2, 1]  const newFirstElement = 4  const newArray = [newFirstElement].concat(array) // [ 4, 3, 2, 1 ]  console.log(newArray); 
  
==============================
2061 at  Tue Oct 12 2021 13:29:37 GMT+0100 (GMT+01:00)
==============================
