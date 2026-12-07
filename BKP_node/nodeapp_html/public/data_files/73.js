73

Tue Oct 12 2021 10:38:59 GMT+0000 (temps universel coordonné)

 HTML DOM Input Text Object

< !DOCTYPE html > < html > < body > < input type = "text"
id = "myText"
value = "Here is were your Text Input goes" > < button onclick = "myFunction()" > Try it < /button>  <p id="output"></p > < script > function myFunction() {
    var x = document.getElementById("myText").value;
    document.getElementById("output").innerHTML = x;
} < /script>  </body > < /html>

