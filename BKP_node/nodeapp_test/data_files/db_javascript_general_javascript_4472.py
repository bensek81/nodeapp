==============================
 store data in browser javascript  
==============================
var testObject = { 'one': 1, 'two': 2, 'three': 3 };  // Put the object into storage localStorage.setItem('testObject', JSON.stringify(testObject));  // Retrieve the object from storage var retrievedObject = localStorage.getItem('testObject');  console.log('retrievedObject: ', JSON.parse(retrievedObject)); 
// localStorage for objects, arrays or any data type var obj = { 	firstName: "Bob",     lastName: "Jeff",     age: 13 } localStorage.setItem("itemname", JSON.stringify(obj)); // Save the obj as string var item = JSON.parse(localStorage.getItem("itemname"));  // ^^ Parse string then set `item` as the obj
localStorage.setItem("user_name", "Bob");  document.body.addEventListener("click", function(){   alert(localStorage.getItem("user_name")) });
  
==============================
4472 at  Tue Oct 12 2021 13:33:43 GMT+0100 (GMT+01:00)
==============================
