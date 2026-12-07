==============================
 clone object in js  
==============================
var student = {name: "Rahul", age: "16", hobby: "football"};  //using ES6 var studentCopy1 = Object.assign({}, student); //using spread syntax var studentCopy2 = {...student};  //Fast cloning with data loss var studentCopy3 = JSON.parse(JSON.stringify(student));
let clone = Object.assign({}, objToClone);
var x = {key: 'value'} var y = JSON.parse(JSON.stringify(x))  //this method actually creates a reference-free version of the object, unlike the other methods //If you do not use Dates, functions, undefined, regExp or Infinity within your object
var x = {myProp: "value"}; var xClone = Object.assign({}, x);  //Obs: nested objects are still copied as reference.
let clone = Object.create(Object.getPrototypeOf(obj), Object.getOwnPropertyDescriptors(obj));
// syntax: let <newObjectName> = {...<initialObjectName>};  // example:  const me = {   name: 'Jakes',   age: 30, }; const friend = {...me}; friend.age = 27; console.log(friend.age); // 27 console.log(me.age); // 30  // ----------------------------- //  BAD // ----------------------------- const me = {   name: 'Jonas',   age: 30, }; const friend = me; friend.age = 27; console.log(friend.age); // 27 console.log(me.age); // 30
  
==============================
745 at  Tue Oct 12 2021 13:27:19 GMT+0100 (GMT+01:00)
==============================
