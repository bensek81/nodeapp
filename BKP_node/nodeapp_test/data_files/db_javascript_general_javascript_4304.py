==============================
 save json object in localstorage javascript  
==============================
var testObject = { 'one': 1, 'two': 2, 'three': 3 };  // Put the object into storage localStorage.setItem('testObject', JSON.stringify(testObject));  // Retrieve the object from storage var retrievedObject = localStorage.getItem('testObject');  console.log('retrievedObject: ', JSON.parse(retrievedObject)); 
  
==============================
4304 at  Tue Oct 12 2021 13:33:27 GMT+0100 (GMT+01:00)
==============================
