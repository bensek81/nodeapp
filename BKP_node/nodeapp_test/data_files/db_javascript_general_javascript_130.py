==============================
 How to insert an element after another element in JavaScript without using a library  
==============================
//insert new Element after some reference Element  function insertAfter(newElement, referenceElement) {      referenceElement.parentNode.insertBefore(newElement, referenceElement.nextSibling);  }    //example usage  var newElement = document.createElement("div");      newElement.innerHTML = "my New Div Text";  var myCurrentElement= document.getElementById("myElementID");      insertAfter(newElement, myCurrentElement);
  
==============================
130 at  Tue Oct 12 2021 13:26:13 GMT+0100 (GMT+01:00)
==============================
