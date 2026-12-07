==============================
 angular local storage  
==============================
function createItem() { 	localStorage.setItem('nameOfItem', 'value');  }  createItem() // Creates a item named 'nameOfItem' and stores a value of 'value'  function getValue() { 	return localStorage.getItem('nameOfItem');   } // Gets the value of 'nameOfItem' and returns it console.log(getValue()); //'value';
localStorage.setItem('dataSource', this.dataSource.length); // setting console.log(localStorage.getItem('dataSource')); // getting
localStorage.setItem('user_name', 'Rohit'); //store a key/value var retrievedUsername = localStorage.getItem('user_name'); //retrieve the key
  
==============================
459 at  Tue Oct 12 2021 13:26:48 GMT+0100 (GMT+01:00)
==============================
