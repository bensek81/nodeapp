==============================
 js get array item by property  
==============================
const jsObjects = [   {id: 1, displayName: "First"},    {id: 2, displayName: "Second"},    {id: 3, displayName: "Third"},    {id: 4, displayName: "Fourth"} ]  // You can use the arrow function expression: var result = jsObjects.find(obj => { 	// Returns the object where 	// the given property has some value    	return obj.id === 1 })  console.log(result)  // Output: {id: 1, displayName: "First"}
const fruits = ['apple', 'banana', 'grapes', 'mango', 'orange'];  const filterItems = (needle, heystack) => {   let query = needle.toLowerCase();   return heystack.filter(item => item.toLowerCase().indexOf(query) >= 0); }  console.log(filterItems('ap', fruits)); // ['apple', 'grapes'] console.log(filterItems('ang', fruits)); // ['mango', 'orange']
var result = jsObjects.find(obj => {   return obj.b === 6 })
// Find an object with a given property in an array const desiredObject = myArray.find(element => element.prop === desiredValue);
  
==============================
3216 at  Tue Oct 12 2021 13:31:35 GMT+0100 (GMT+01:00)
==============================
