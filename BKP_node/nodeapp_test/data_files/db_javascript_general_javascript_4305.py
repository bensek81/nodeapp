==============================
 save local storage javascript  
==============================
var testObject = { 'one': 1, 'two': 2, 'three': 3 };  // Put the object into storage localStorage.setItem('testObject', JSON.stringify(testObject));  // Retrieve the object from storage var retrievedObject = localStorage.getItem('testObject');  console.log('retrievedObject: ', JSON.parse(retrievedObject));
//Set item localStorage.setItem('myCat', 'Tom'); //Get item var cat = localStorage.getItem("myCat"); //Remove item localStorage.removeItem("lastname"); //Remove all items localStorage.clear();
localStorage.setItem('myCat', 'Tom');  var cat = localStorage.getItem('myCat');  localStorage.removeItem('myCat');  // Clear all items localStorage.clear(); 
--------------------------------------------- ----- Solving problem with LOCALSTORAGE ----- ---------------------------------------------  // string   var texts = "Hello Zidane, welcome to https://learn-tech-tips.blogspot.com";  localStorage.setItem('texts',  texts);  var texts = localStorage.getItem('texts');  // array // string   var item = {};  item[id] = {    'id':       id,    'number':   number,     'price':    price,  };  localStorage.setItem('items', JSON.stringify(items));  var items = JSON.parse(localStorage.getItem('items'));  // Remove item localStorage.removeItem("items"); localStorage.removeItem("texts");  // Remove all items localStorage.clear();  
function createItem() { 	localStorage.setItem('nameOfItem', 'value');  }  createItem() // Creates a item named 'nameOfItem' and stores a value of 'value'  function getValue() { 	return localStorage.getItem('nameOfItem');   } // Gets the value of 'nameOfItem' and returns it console.log(getValue()); //'value';
localStorage.setItem('user_name', 'Rohit'); //store a key/value var retrievedUsername = localStorage.getItem('user_name'); //retrieve the key
  
==============================
4305 at  Tue Oct 12 2021 13:33:27 GMT+0100 (GMT+01:00)
==============================
