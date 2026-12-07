1969

Mon Oct 04 2021 19:28:14 GMT+0100 (GMT+01:00)

  code-examples  javascript  stop settimeout  ?

var myVar;

function myFunction() {
    myVar = setTimeout(function() {
        alert("Hello");
    }, 3000);
}

function myStopFunction() {
    clearTimeout(myVar);
}
var timer1 = setTimeout(function() {
    removeStatusIndicator();
}, statusTimeout);
clearTimeout(timer1)

