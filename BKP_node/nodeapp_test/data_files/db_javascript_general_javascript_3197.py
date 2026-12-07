==============================
 js find key by value in object  
==============================
function getKeyByValue(object, value) {   return Object.keys(object).find(key => object[key] === value); }   const map = {"first" : "1", "second" : "2"}; console.log(getKeyByValue(map,"2"));
Object.keys(object).find(key => object[key] === value)
const person = {   name: 'Bob',   age: 47 }  Object.keys(person).forEach((key) => {   console.log(person[key]); // 'Bob', 47 });
  
==============================
3197 at  Tue Oct 12 2021 13:31:33 GMT+0100 (GMT+01:00)
==============================
