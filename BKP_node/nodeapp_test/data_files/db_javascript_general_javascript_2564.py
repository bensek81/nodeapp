==============================
 javascript remove element  
==============================
//removing element by ID  var element = document.getElementById("myElementID");      element.parentNode.removeChild(element);
var div = document.getElementById('div-01'); div.remove();
//remove a dom element var element = document.getElementById("someId"); 	element.parentNode.removeChild(element);  //remove element from array var colors=["red","green","blue","yellow"]; var blue=colors.splice(2, 1);//first arg is array index to remove //colors is now ["red","green","yellow"] 
const labelEmail = document.getElementById('label-email'); labelEmail.remove();
Removing an element is much easier, as it only requires the element's ID. 1. function removeElement(elementId) { 2. // Removes an element from the document. 3. var element = document. getElementById(elementId); 4. element. parentNode. removeChild(element); 5. }  Example: <h1>The remove() Method</h1>  <p>The remove() method removes the element from the DOM.</p>  <p id="demo">Click the button, and this paragraph will be removed from the DOM.</p>  <button onclick="myFunction()">Remove paragraph</button>  <script> function myFunction() {   var myobj = document.getElementById("demo");   myobj.remove(); } </script>
const node = document.getElementById("node"); node.parentNode.removeChild(node);
  
==============================
2564 at  Tue Oct 12 2021 13:30:29 GMT+0100 (GMT+01:00)
==============================
