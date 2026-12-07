==============================
 javscript insert element after another  
==============================
//insert new Element after some reference Element  function insertAfter(newElement, referenceElement) {      referenceElement.parentNode.insertBefore(newElement, referenceElement.nextSibling);  }    //example usage  var newElement = document.createElement("div");      newElement.innerHTML = "my New Div Text";  var myCurrentElement= document.getElementById("myElementID");      insertAfter(newElement, myCurrentElement);
  
==============================
2762 at  Tue Oct 12 2021 13:30:49 GMT+0100 (GMT+01:00)
==============================
