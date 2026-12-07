==============================
 How to insert an element after another element in JavaScript without using a library  
==============================
//insert new Element after some reference Element  function insertAfter(newElement, referenceElement) {      referenceElement.parentNode.insertBefore(newElement, referenceElement.nextSibling);  }    //example usage  var newElement = document.createElement("div");      newElement.innerHTML = "my New Div Text";  var myCurrentElement= document.getElementById("myElementID");      insertAfter(newElement, myCurrentElement);
  
==============================
246 at  Mon Oct 11 2021 12:22:22 GMT+0100 (GMT+01:00)
==============================
