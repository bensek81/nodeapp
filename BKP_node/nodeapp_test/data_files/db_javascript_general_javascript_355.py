==============================
 add style javascript  
==============================
// Bad: element.setAttribute("style", "background-color: red;"); // Good: element.style.backgroundColor = "red"; 
//Pure JavaScript DOM var el = document.getElementById("elementID"); el.style.css-property = "cssattribute";  //When doing A CSS property that have multiple words, its typed differently //Instead of spaces or dashes, use camelCase //Example: el.style.backgroundColor = "blue";  //Make sure before using jQuery, link the jQuery library to your code //JavaScript with jQuery //jQuery can use CSS property to fid=nd an element $("#elementID").css("css-property", "css-attribute");  //On jQuery, the CSS property is typed like normal CSS property //Example:  $("#elementID").css("background-color", "blue");  //If you want multiple property for jQuery, you can stack them on one code //instead of typing each attribute //Example:  $("#elementID").css({"css-property": "css-attribute", "css-property": "css-attribute"});  //you can also make them nice by adding line breaks //Example:  $("#elementID").css({   "css-property": "css-attribute",   "css-property": "css-attribute"}); //You can add as much CSS property and attribute as you want //just make sure, always end it with a comma before adding another one //the last property doesn't need a comma 
<html> <body>  <p id="p2">Hello World!</p>  <script> document.getElementById("p2").style.color = "blue"; </script>  <p>The paragraph above was changed by a script.</p>  </body> </html>
var elem = document.querySelector('#some-element');  // Set color to purple elem.style.color = 'purple';  // Set the background color to a light gray elem.style.backgroundColor = '#e5e5e5';  // Set the height to 150px elem.style.height = '150px'; 
element.style.backgroundColor = "red";   // set the background color of an element to red
  
==============================
355 at  Tue Oct 12 2021 13:26:38 GMT+0100 (GMT+01:00)
==============================
