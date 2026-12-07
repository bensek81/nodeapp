==============================
 javascript set local storage value  
==============================
var testObject = { 'one': 1, 'two': 2, 'three': 3 };  // Put the object into storage localStorage.setItem('testObject', JSON.stringify(testObject));  // Retrieve the object from storage var retrievedObject = localStorage.getItem('testObject');  console.log('retrievedObject: ', JSON.parse(retrievedObject));
localStorage.setItem("mytime", Date.now());
  
==============================
2642 at  Tue Oct 12 2021 13:30:37 GMT+0100 (GMT+01:00)
==============================
