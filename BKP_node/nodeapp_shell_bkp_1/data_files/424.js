424

Mon Oct 04 2021 19:24:43 GMT+0100 (GMT+01:00)

  code-examples  javascript  delete all childs in node  ?

while (myNode.firstChild) {
    myNode.removeChild(myNode.lastChild);
}
var myDiv = document.getElementById("myDivID");
myDiv.innerHTML = ""; //remove all child elements inside of myDiv

