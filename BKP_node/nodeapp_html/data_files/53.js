53

Mon Oct 04 2021 19:24:01 GMT+0100 (GMT+01:00)

  code-examples  javascript  How to insert an element after another element in JavaScript without using a library  ?

//insert new Element after some reference Element  function insertAfter(newElement, referenceElement) {      referenceElement.parentNode.insertBefore(newElement, referenceElement.nextSibling);  }    //example usage  var newElement = document.createElement("div");      newElement.innerHTML = "my New Div Text";  var myCurrentElement= document.getElementById("myElementID");      insertAfter(newElement, myCurrentElement);

