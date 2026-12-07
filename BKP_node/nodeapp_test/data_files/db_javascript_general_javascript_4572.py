==============================
 turn object into string javascript  
==============================
var obj = {a: "a", b: "b" /*...*/}; var string = JSON.stringify(obj); // OUTPUT: // "{'a':'a', 'b':'b'}"
const myObj = {   name: 'Skip',   age: 2,   favoriteFood: 'Steak' };  const myObjStr = JSON.stringify(myObj);  console.log(myObjStr); // "{"name":"Skip","age":2,"favoriteFood":"Steak"}"  console.log(JSON.parse(myObjStr)); // Object {name:"Skip",age:2,favoriteFood:"Steak"}
var myJSON = JSON.stringify(obj);
String(yourobject); //r
 const obj = {name: "John", age: 30, city: "New York"};  
  
==============================
4572 at  Tue Oct 12 2021 13:33:53 GMT+0100 (GMT+01:00)
==============================
