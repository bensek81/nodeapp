==============================
 js check if object has property  
==============================
if (obj.hasOwnProperty('prop')) {     // do something }
const object1 = new Object(); object1.property1 = 42;  console.log(object1.hasOwnProperty('property1')); // expected output: true
for (var name in object) {       if (object.hasOwnProperty(name)) {          // do something with name                         }   }  // OR  const hero = {   name: 'Batman' };  hero.hasOwnProperty('name');     // => true hero.hasOwnProperty('realName'); // => false
const hero = {   name: 'Batman' };  hero.hasOwnProperty('name');     // => true hero.hasOwnProperty('realName'); // => false
var person = {'first_name': 'bill','age':20};    if ( person.hasOwnProperty('first_name') ) {      //person has a first_name property  }  
  
==============================
3141 at  Tue Oct 12 2021 13:31:27 GMT+0100 (GMT+01:00)
==============================
