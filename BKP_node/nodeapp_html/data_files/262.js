262

Mon Oct 04 2021 19:24:26 GMT+0100 (GMT+01:00)

  code-examples  javascript  cancel settimeout  ?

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
// wait 1000ms and then run func() let myTimeout = setTimeout(func, 1000); // cancel the timeout clearTimeout(myTimeout);

