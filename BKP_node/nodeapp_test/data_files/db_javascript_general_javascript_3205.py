==============================
 js foreach querySelectorAll  
==============================
const allSpanElements = document.querySelectorAll('span');  allSpanElements.forEach((spanElement) => {   	// Here comes the Code that should be executed on every Element, e.g. 	spanElement.innerHTML = "This Content will appear on every span Element now"; });
var container = document.querySelector("#test"); var matches = container.querySelectorAll("div.highlighted > p");
var matches = document.querySelectorAll("p");
<article class="article first">   <div class="wrapper">      <div class="oferts">        <div class="pro"></div>        <h1>This is the Pro Version</h1>       </div>     <div class="oferts">        <div class="normal"></div>        <h1>This is the normal Version</h1>       </div>   </div> </article>   // You will get a NodeList as Output // Try to do : console.log(typeof(oferts)) And you will see the type <script> var articleFirst = document.querySelectorAll("article.first"); console.log(articleFirst) var oferts = articleFirst[0].querySelectorAll(".oferts"); console.log(oferts) </script>
elementList = parentNode.querySelectorAll(selectors); 
var matches = document.querySelectorAll("div.note, div.alert"); 
  
==============================
3205 at  Tue Oct 12 2021 13:31:34 GMT+0100 (GMT+01:00)
==============================
