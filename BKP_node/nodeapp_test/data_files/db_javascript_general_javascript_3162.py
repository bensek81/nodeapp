==============================
 js create div  
==============================
document.body.onload = addElement;  function addElement () {   // create a new div element   const newDiv = document.createElement("div");    // and give it some content   const newContent = document.createTextNode("Hi there and greetings!");    // add the text node to the newly created div   newDiv.appendChild(newContent);    // add the newly created element and its content into the DOM   const currentDiv = document.getElementById("div1");   document.body.insertBefore(newDiv, currentDiv); }
var btn = document.createElement('div');  btn.setAttribute("id", "div1");
var newDiv = document.createElement("div"); document.body.appendChild(newDiv);
Your code works well you just mistyped this line of code:  document.getElementbyId('lc').appendChild(element);  change it with this: (The "B" should be capitalized.)  document.getElementById('lc').appendChild(element);   HERE IS MY EXAMPLE:  <html> <head>  <script>  function test() {      var element = document.createElement("div");     element.appendChild(document.createTextNode('The man who mistook his wife for a hat'));     document.getElementById('lc').appendChild(element);  }  </script>  </head> <body> <input id="filter" type="text" placeholder="Enter your filter text here.." onkeyup = "test()" />  <div id="lc" style="background: blue; height: 150px; width: 150px; }" onclick="test();">   </div> </body>  </html>
var btn = document.createElement("BUTTON");   // Create a <button> element btn.innerHTML = "CLICK ME";                   // Insert text document.body.appendChild(btn);               // Append <button> to <body>
document.body.onload = addElement;  function addElement () {    // create a new div element    var newDiv = document.createElement("div");    // and give it some content    var newContent = document.createTextNode("Hi there and greetings!");    // add the text node to the newly created div   newDiv.appendChild(newContent);      // add the newly created element and its content into the DOM    var currentDiv = document.getElementById("div1");    document.body.insertBefore(newDiv, currentDiv);  }
  
==============================
3162 at  Tue Oct 12 2021 13:31:29 GMT+0100 (GMT+01:00)
==============================
