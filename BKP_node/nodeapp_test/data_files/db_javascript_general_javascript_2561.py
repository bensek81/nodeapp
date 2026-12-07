==============================
 javascript remove dom element  
==============================
//removing element by ID  var element = document.getElementById("myElementID");      element.parentNode.removeChild(element);
//remove a dom element var element = document.getElementById("someId"); 	element.parentNode.removeChild(element);  //remove element from array var colors=["red","green","blue","yellow"]; var blue=colors.splice(2, 1);//first arg is array index to remove //colors is now ["red","green","yellow"] 
var elem = document.querySelector('#some-element'); elem.parentNode.removeChild(elem); 
const labelEmail = document.getElementById('label-email'); labelEmail.remove();
// Get the element you want to remove var element = document.getElementById(elementId);  // Get the parent and remove the element since it is a child of the parent element.parentNode.removeChild(element);
var colors=["red","green","blue","yellow"]; var blue=colors.splice("green")
  
==============================
2561 at  Tue Oct 12 2021 13:30:29 GMT+0100 (GMT+01:00)
==============================
