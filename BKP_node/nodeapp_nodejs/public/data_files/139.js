139

Thu Oct 14 2021 19:40:00 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  delete all childs in node

while (myNode.firstChild) {
    myNode.removeChild(myNode.lastChild);
}
var myDiv = document.getElementById("myDivID");
myDiv.innerHTML = ""; //remove all child elements inside of myDiv

