==============================
 How to tell if an attribute exists on an object  
==============================
const user = {     name: "Sicrano",     age: 14 }  user.hasOwnProperty('name');       // Retorna true user.hasOwnProperty('age');        // Retorna true user.hasOwnProperty('gender');     // Retorna false user.hasOwnProperty('address');    // Retorna false
  
==============================
137 at  Tue Oct 12 2021 13:26:14 GMT+0100 (GMT+01:00)
==============================
