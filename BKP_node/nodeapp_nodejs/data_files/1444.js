1444

Mon Oct 04 2021 19:27:04 GMT+0100 (GMT+01:00)

  code-examples  javascript  js on page ready  ?

$(document).ready(function() {
    console.log("ready!");
});
document.addEventListener("DOMContentLoaded", function(event) { // your code here });  Better than   window.onload = function(){     // code goes here };

