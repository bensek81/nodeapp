==============================
 stringify  
==============================
var obj = {a: "a", b: "b" /*...*/}; var string = JSON.stringify(obj); // OUTPUT: // "{'a':'a', 'b':'b'}"
JSON.stringify(value) JSON.stringify(value, replacer) JSON.stringify(value, replacer, space) 
let data = {   name: "John Smith",   age: 30,   hobbies: ["Programming", "Video Games"] };  // {name:"John Smith",age:30,hobbies:["Programming","Video Games"]} let miny = JSON.stringify(data);  // The 4 parameter signifys 4 spaces. You can also use "\t". /* {  *     name: "John Smith",  *     age: 30,  *     ...  */ let pretty = JSON.stringify(data, null, 4);
console.log(JSON.stringify({ x: 5, y: 6 })); // expected output: "{"x":5,"y":6}"  console.log(JSON.stringify([new Number(3), new String('false'), new Boolean(false)])); // expected output: "[3,"false",false]"  console.log(JSON.stringify({ x: [10, undefined, function(){}, Symbol('')] })); // expected output: "{"x":[10,null,null,null]}"  console.log(JSON.stringify(new Date(2006, 0, 2, 15, 4, 5))); // expected output: ""2006-01-02T15:04:05.000Z""
var person={"first_name":"Tony","last_name":"Hawk","age":31};  var personJSONString=JSON.stringify(person); 
const myObj = {   name: 'Skip',   age: 2,   favoriteFood: 'Steak' };  const myObjStr = JSON.stringify(myObj);  console.log(myObjStr); // "{"name":"Skip","age":2,"favoriteFood":"Steak"}"  console.log(JSON.parse(myObjStr)); // Object {name:"Skip",age:2,favoriteFood:"Steak"}
  
==============================
4489 at  Tue Oct 12 2021 13:33:45 GMT+0100 (GMT+01:00)
==============================
