==============================
 js array to json  
==============================
// Array to JSON: const jsonString = JSON.stringify(yourArray); // JSON to Object / Array const yourData = JSON.parse(jsonString);
var arr = [ "John", "Peter", "Sally", "Jane" ]; var myJSON = JSON.stringify(arr);
var person={"first_name":"Tony","last_name":"Hawk","age":31};  var personJSONString=JSON.stringify(person); 
const myObj = {   name: 'Skip',   age: 2,   favoriteFood: 'Steak' };  const myObjStr = JSON.stringify(myObj);  console.log(myObjStr); // "{"name":"Skip","age":2,"favoriteFood":"Steak"}"  console.log(JSON.parse(myObjStr)); // Object {name:"Skip",age:2,favoriteFood:"Steak"}
var jsonPerson = '{"first_name":"billy", "age":23}';  var personObject = JSON.parse(jsonPerson); //parse json string into JS object
var json_data = {"2013-01-21":1,"2013-01-22":7}; var result = [];  for(var i in json_data)     result.push([i, json_data [i]]);   var data = new google.visualization.DataTable(); data.addColumn('string', 'Topping'); data.addColumn('number', 'Slices'); data.addRows(result); 
  
==============================
3113 at  Tue Oct 12 2021 13:31:25 GMT+0100 (GMT+01:00)
==============================
