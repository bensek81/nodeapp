==============================
 create array from htmlcollection  
==============================
//Use the Array.from() method to convert a nodelist or HTMLcollection into an array.  let elements = document.getElementsByClassName("classnameHere"); let arrayOfElements = Array.from(elements);  //Now arrayOfElements is iterable with methods such as .forEach().
var boxes = Array.prototype.slice.call(document.getElementsByClassName('box'));  var boxes = [].slice.call(document.getElementsByClassName('box'));
  
==============================
858 at  Tue Oct 12 2021 13:27:31 GMT+0100 (GMT+01:00)
==============================
