==============================
 javascript add attribute  
==============================
var element = document.getElementById('btnBuild'); element.setAttribute("disabled", "disabled");
	// Selecting the element     var btn = document.getElementById("myBtn"); 	     // Setting new attributes     btn.setAttribute("class", "click-btn");     btn.setAttribute("disabled", "");
//This is for creating an attribute with setAttributeNode <script> var f = document.querySelector("#menu-item-16 > a");// Get the <a> element var c = document.createAttribute("target");// Create a "target" attribute c.value = "_blank"; // Set the value of the target attribute f.setAttributeNode(c); // Add the target attribute to <a> </script>  //With setAttribute <script> let e = document.querySelector("#menu-item-16 > a"); e.setAttribute("target", "_blank"); </script>
Element.setAttribute(name, value);
element.setAttribute(name, value); element.setAttribute("style", "background-color: red;");
// Here's what you do for the style attribute span.setAttribute("style", "width:110%;float:center;left-margin:-10px;top-margin:-10;");
  
==============================
2053 at  Tue Oct 12 2021 13:29:36 GMT+0100 (GMT+01:00)
==============================
