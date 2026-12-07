==============================
 js save local storage  
==============================
var testObject = { 'one': 1, 'two': 2, 'three': 3 };  // Put the object into storage localStorage.setItem('testObject', JSON.stringify(testObject));  // Retrieve the object from storage var retrievedObject = localStorage.getItem('testObject');  console.log('retrievedObject: ', JSON.parse(retrievedObject));
//Set item localStorage.setItem('myCat', 'Tom'); //Get item var cat = localStorage.getItem("myCat"); //Remove item localStorage.removeItem("lastname"); //Remove all items localStorage.clear();
localStorage.setItem('myCat', 'Tom');  var cat = localStorage.getItem('myCat');  localStorage.removeItem('myCat');  // Clear all items localStorage.clear(); 
localStorage.setItem("user_name", "Bob");  document.body.addEventListener("click", function(){   alert(localStorage.getItem("user_name")) });
// Store localStorage.lastname = "Smith"; // Retrieve document.getElementById("result").innerHTML = localStorage.lastname; // Remove localStorage.removeItem("lastname");
var cat = localStorage.getItem('myCat');
  
==============================
3352 at  Tue Oct 12 2021 13:31:48 GMT+0100 (GMT+01:00)
==============================
