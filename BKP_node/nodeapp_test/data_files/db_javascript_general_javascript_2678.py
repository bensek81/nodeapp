==============================
 javascript store object in local storage  
==============================
var person = { "name": "billy", "age": 23};    localStorage.setItem('person', JSON.stringify(person)); //stringify object and store  var retrievedPerson = JSON.parse(localStorage.getItem('person')); //retrieve the object
  
==============================
2678 at  Tue Oct 12 2021 13:30:41 GMT+0100 (GMT+01:00)
==============================
