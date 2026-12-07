==============================
 frameworks  nodejs  nodejs delete object key  
==============================
let person = {
  firstname: 'John',
  lastname: 'Doe'
}

console.log(person.firstname);
// expected output: "John"

delete person.firstname;

console.log(person.firstname);
// expected output: undefinedvar obj = {a: 5, b: 3};
delete obj["a"];
console.log(obj); // {b: 3}// Example 1
var key = "Cow";
delete thisIsObject[key]; 

// Example 2
delete thisIsObject["Cow"];

// Example 3
delete thisIsObject.Cow;delete obj.firstname;  
==============================
725 at  Thu Oct 14 2021 20:41:45 GMT+0100 (GMT+01:00)
==============================
