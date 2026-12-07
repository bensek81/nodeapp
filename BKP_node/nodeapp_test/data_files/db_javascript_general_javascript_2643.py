==============================
 javascript set localstorage  
==============================
var testObject = { 'one': 1, 'two': 2, 'three': 3 };  // Put the object into storage localStorage.setItem('testObject', JSON.stringify(testObject));  // Retrieve the object from storage var retrievedObject = localStorage.getItem('testObject');  console.log('retrievedObject: ', JSON.parse(retrievedObject));
// SET localStorage.setItem('myCat', 'Link');  // GET let aValue = localStorage.getItem('myCat');
localStorage.getItem('data') localStorage.setItem('token', 'token here'); localStorage.removeItem('token');
function populateStorage() {   localStorage.setItem('bgcolor', 'red');   localStorage.setItem('font', 'Helvetica');   localStorage.setItem('image', 'myCat.png'); }
localStorage.setItem("mytime", Date.now());
     localStorage.setItem('data', JSON.stringify(arryName)); 
  
==============================
2643 at  Tue Oct 12 2021 13:30:37 GMT+0100 (GMT+01:00)
==============================
