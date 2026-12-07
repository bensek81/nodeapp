==============================
 javascript object first key  
==============================
var obj = { first: 'someVal' }; obj[Object.keys(obj)[0]]; //returns 'someVal' 
var person = {"name":"Steve","age":43}; var firstKeyValue = person[Object.keys(person)[0]]; //"Steve"
var example = {     foo1: { /* stuff1 */},     foo2: { /* stuff2 */},     foo3: { /* stuff3 */} };  let [first] = Object.keys(example)  console.log(first)
  
==============================
2479 at  Tue Oct 12 2021 13:30:21 GMT+0100 (GMT+01:00)
==============================
