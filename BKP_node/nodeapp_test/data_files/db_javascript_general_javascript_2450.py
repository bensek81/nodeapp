==============================
 javascript loop through object array  
==============================
/* new options with IE6: loop through array of objects */  const people = [   {id: 100, name: 'Vikash'},   {id: 101, name: 'Sugam'},   {id: 102, name: 'Ashish'} ];  // using for of for (let persone of people) {   console.log(persone.id + ': ' + persone.name); }  // using forEach(...) people.forEach(person => {  console.log(persone.id + ': ' + persone.name); }); // output of above two methods // 100: Vikash // 101: Sugam // 102: Ashish   // forEach(...) with index people.forEach((person, index) => {  console.log(index + ': ' + persone.name); }); // output of above code in console // 0: Vikash // 1: Sugam // 2: Ashish 
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
for (var prop in obj) {     if (Object.prototype.hasOwnProperty.call(obj, prop)) {         // do stuff     } }
var array = ["e", 5, "cool", 100];  for (let i = 0; i < array.length; i++) { 	console.log(array[i]); }  // This is a common method used to loop through elements in arrays. // You can use this to change elements, read them, and edit them
  
==============================
2450 at  Tue Oct 12 2021 13:30:18 GMT+0100 (GMT+01:00)
==============================
