==============================
 How to tell if an attribute exists on an object  
==============================
const user = {     name: "Sicrano",     age: 14 }  user.hasOwnProperty('name');       // Retorna true user.hasOwnProperty('age');        // Retorna true user.hasOwnProperty('gender');     // Retorna false user.hasOwnProperty('address');    // Retorna false
  
==============================
253 at  Mon Oct 11 2021 12:22:23 GMT+0100 (GMT+01:00)
==============================
