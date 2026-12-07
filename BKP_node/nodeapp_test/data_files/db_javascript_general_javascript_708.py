==============================
 check the properties of an object in javascript  
==============================
for (var name in object) {       if (object.hasOwnProperty(name)) {          // do something with name                         }   }  // OR  const hero = {   name: 'Batman' };  hero.hasOwnProperty('name');     // => true hero.hasOwnProperty('realName'); // => false
const hero = {   name: 'Batman' };  hero.hasOwnProperty('name');     // => true hero.hasOwnProperty('realName'); // => false
  
==============================
708 at  Tue Oct 12 2021 13:27:15 GMT+0100 (GMT+01:00)
==============================
