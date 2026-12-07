==============================
 Javascript store in localStorage  
==============================
var person = { "name": "billy", "age": 23};    localStorage.setItem('person', JSON.stringify(person)); //stringify object and store  var retrievedPerson = JSON.parse(localStorage.getItem('person')); //retrieve the object
localStorage.setItem('user_name', 'Rohit'); //store a key/value var retrievedUsername = localStorage.getItem('user_name'); //retrieve the key
localStorage.setItem(key, val); var val = localStorage.getItem(key); localStorage.removeItem(key); localStorage.clear();
  
==============================
307 at  Mon Oct 11 2021 12:22:28 GMT+0100 (GMT+01:00)
==============================
