==============================
 javascript for each key in object  
==============================
'use strict'; // ECMAScript 2017 const object = {'a': 1, 'b': 2, 'c' : 3}; for (const [key, value] of Object.entries(object)) {   console.log(key, value); }
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
var lunch = { 	sandwich: 'ham', 	snack: 'chips', 	drink: 'soda', 	desert: 'cookie', 	guests: 3, 	alcohol: false, };  Object.keys(lunch).forEach(function (item) { 	console.log(item); // key 	console.log(lunch[item]); // value });  // returns "sandwich", "ham", "snack", "chips", "drink", "soda", "desert", "cookie", "guests", 3, "alcohol", false 
// For a functional one-liner Object.keys(pokemons).forEach(console.log); // Bulbasaur // Charmander // Squirtle // Pikachu
  
==============================
2280 at  Tue Oct 12 2021 13:30:00 GMT+0100 (GMT+01:00)
==============================
