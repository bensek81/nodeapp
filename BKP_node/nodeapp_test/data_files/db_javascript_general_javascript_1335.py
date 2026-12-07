==============================
 get child element by class javascript  
==============================
var element = document.querySelector('#Element'); var elementChildren = element.querySelectorAll('.Element-child');
// get child element of #test with class my-class var testContainer = document.querySelector('#test'); var childNodeByClass = testContainer.querySelector('.my-class'); 
var doc = document.getElementById("test"); var notes = null; for (var i = 0; i < doc.childNodes.length; i++) {     if (doc.childNodes[i].className == "4") {       notes = doc.childNodes[i];       break;     }         }
  
==============================
1335 at  Tue Oct 12 2021 13:28:24 GMT+0100 (GMT+01:00)
==============================
