==============================
 js loop through object  
==============================
Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );
// object to loop through let obj = { first: "John", last: "Doe" };  // loop through object and log each key and value pair //ECMAScript 5 Object.keys(obj).forEach(function(key) {     console.log(key, obj[key]); });  //ECMAScript 6 for (const key of Object.keys(obj)) {     console.log(key, obj[key]); }  //ECMAScript 8 Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );  // OUTPUT /*    first John    last Doe */
const obj = { a: 1, b: 2 };  Object.keys(obj).forEach(key => { 	console.log("key: ", key);   	console.log("Value: ", obj[key]); } );
const object = { a: 1, b: 2, c: 3 };  for (const property in object) {   console.log(`${property}: ${object[property]}`); }
const obj = { a: 1, b: 2, c: 3 }  for (const [key, value] of Object.entries(obj)) { 	console.log(key, value) }
for (var key in validation_messages) {     // skip loop if the property is from prototype     if (!validation_messages.hasOwnProperty(key)) continue;      var obj = validation_messages[key];     for (var prop in obj) {         // skip loop if the property is from prototype         if (!obj.hasOwnProperty(prop)) continue;          // your code         alert(prop + " = " + obj[prop]);     } }
  
==============================
3273 at  Tue Oct 12 2021 13:31:40 GMT+0100 (GMT+01:00)
==============================
