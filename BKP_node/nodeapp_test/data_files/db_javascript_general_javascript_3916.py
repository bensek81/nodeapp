==============================
 querySelectorAll example  
==============================
const allSpanElements = document.querySelectorAll('span');  allSpanElements.forEach((spanElement) => {   	// Here comes the Code that should be executed on every Element, e.g. 	spanElement.innerHTML = "This Content will appear on every span Element now"; });
// Obtain a NodeList of all of the <p> elements in the document const matches = document.querySelectorAll("p");
var container = document.querySelector("#test"); var matches = container.querySelectorAll("div.highlighted > p");
/*The querySelector() method returns the first element that matches a specified  CSS selector(s) in the document. Note: The querySelector() method only returns  the first element that matches the specified selectors. To return all the  matches, use the querySelectorAll() method instead.*/  // for example   //for class document.querySelector(".ClassName")  // for id  document.querySelector("#ID")  // etc.
var test = document.querySelectorAll('input[value][type="checkbox"]:not([value=""])');
var elements = document.getElementsByTagName("*");
  
==============================
3916 at  Tue Oct 12 2021 13:32:48 GMT+0100 (GMT+01:00)
==============================
