81

Tue Oct 12 2021 10:39:00 GMT+0000 (temps universel coordonné)

 HTML button onclick

var element = document.getElementById("elem");
element.onclick = function(event) {
        console.log(event);
    } <
    !DOCTYPE html > < html > < head > < title > Title of the document < /title>   </head > < body > < p > There is a hidden message
for you.Click to see it. < /p>     <button onclick="myFunction()">Click me!</button > < p id = "demo" > < /p>     <script>       function myFunction() {         document.getElementById("demo").innerHTML = "Hello Dear Visitor!</br > We are happy that you 've chosen our website to learn programming languages. We'
re sure you 'll become one of the best programmers in your country. Good luck to you!";       }     </script>   </body> </html> <
    a href = 'http://www.google.com'
onclick = 'return check()' > check < /a>  <script type='text/javascript
'> function check() {     return false; } </script> <
button onclick = "Function()" > Text < /button>
document.getElementById('button').onclick = function() {
    alert("button was clicked");
};
var myElem = document.getElementByID('ElemID');
myElem.onclick = function() { //do stuff }

