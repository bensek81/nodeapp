==============================
 javascript loop through array of objects es6  
==============================
/* new options with IE6: loop through array of objects */  const people = [   {id: 100, name: 'Vikash'},   {id: 101, name: 'Sugam'},   {id: 102, name: 'Ashish'} ];  // using for of for (let persone of people) {   console.log(persone.id + ': ' + persone.name); }  // using forEach(...) people.forEach(person => {  console.log(persone.id + ': ' + persone.name); }); // output of above two methods // 100: Vikash // 101: Sugam // 102: Ashish   // forEach(...) with index people.forEach((person, index) => {  console.log(index + ': ' + persone.name); }); // output of above code in console // 0: Vikash // 1: Sugam // 2: Ashish 
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
var people=[   {first_name:"john",last_name:"doe"},   {first_name:"mary",last_name:"beth"} ]; for (let i = 0; i < people.length; i++) {    console.log(people[i].first_name); }
var sandwiches = [ 	'tuna', 	'ham', 	'turkey', 	'pb&j' ];  sandwiches.forEach(function (sandwich, index) { 	console.log(index); 	console.log(sandwich); });  // returns 0, "tuna", 1, "ham", 2, "turkey", 3, "pb&j" 
var arr = [{id: 1},{id: 2},{id: 3}];  for (var elm of arr) {   console.log(elm); }
var array = ["e", 5, "cool", 100];  for (let i = 0; i < array.length; i++) { 	console.log(array[i]); }  // This is a common method used to loop through elements in arrays. // You can use this to change elements, read them, and edit them
  
==============================
2445 at  Tue Oct 12 2021 13:30:17 GMT+0100 (GMT+01:00)
==============================
