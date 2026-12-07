==============================
 store data in localstorage javascript  
==============================
var testObject = { 'one': 1, 'two': 2, 'three': 3 };  // Put the object into storage localStorage.setItem('testObject', JSON.stringify(testObject));  // Retrieve the object from storage var retrievedObject = localStorage.getItem('testObject');  console.log('retrievedObject: ', JSON.parse(retrievedObject));
var person = { "name": "billy", "age": 23};    localStorage.setItem('person', JSON.stringify(person)); //stringify object and store  var retrievedPerson = JSON.parse(localStorage.getItem('person')); //retrieve the object
localStorage.setItem('user_name', 'Rohit'); //store a key/value var retrievedUsername = localStorage.getItem('user_name'); //retrieve the key
localStorage.setItem("user_name", "Bob");  document.body.addEventListener("click", function(){   alert(localStorage.getItem("user_name")) });
export const setToLS = (key, value) => {   window.localStorage.setItem(key, JSON.stringify(value)); }  export const getFromLS = key => {   const value = window.localStorage.getItem(key);    if (value) {     return JSON.parse(value);   } }
  
==============================
4473 at  Tue Oct 12 2021 13:33:43 GMT+0100 (GMT+01:00)
==============================
