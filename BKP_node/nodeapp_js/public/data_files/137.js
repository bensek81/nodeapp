137

Tue Oct 12 2021 12:26:14 GMT+0000 (temps universel coordonné)

 How to tell if an attribute exists on an object

const user = {
    name: "Sicrano",
    age: 14
}
user.hasOwnProperty('name'); // Retorna true user.hasOwnProperty('age');        // Retorna true user.hasOwnProperty('gender');     // Retorna false user.hasOwnProperty('address');    // Retorna false

