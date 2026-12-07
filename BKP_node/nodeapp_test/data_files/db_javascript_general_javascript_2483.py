==============================
 javascript object toarray  
==============================
var obj = {"1":5,"2":7,"3":0,"4":0,"5":0,"6":0,"7":0,"8":0,"9":0,"10":0,"11":0,"12":0} var result = Object.keys(obj).map(function(key) {   return [Number(key), obj[key]]; });  console.log(result);
//ES6 Object to Array  const numbers = {   one: 1,   two: 2, };  console.log(Object.values(numbers)); // [ 1, 2 ]  console.log(Object.entries(numbers)); // [ ['one', 1], ['two', 2] ]
//Supposing fooObj to be an object  fooArray = Object.entries(fooObj);  fooArray.forEach(([key, value]) => {   console.log(key); // 'one'   console.log(value); // 1 }) 
var object = {'Apple':1,'Banana':8,'Pineapple':null}; //convert object keys to array var k = Object.keys(object); //convert object values to array var v = Object.values(object);
const numbers = {   one: 1, };  const objectArray = Object.entries(numbers);  objectArray.forEach(([key, value]) => {   console.log(key); // 'one'   console.log(value); // 1 }); 
  
==============================
2483 at  Tue Oct 12 2021 13:30:21 GMT+0100 (GMT+01:00)
==============================
