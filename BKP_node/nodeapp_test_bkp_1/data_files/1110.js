1110

Fri Oct 15 2021 11:21:44 GMT+0100 (GMT+01:00)

js variables redefine

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript Variables < /h2>

    <
    p > If you re - declare a JavaScript variable, it will not lose its value. < /p>

    <
    p id = "demo" > < /p>

    <
    script >
    var carName = "Volvo";
var carName;
document.getElementById("demo").innerHTML = carName; <
/script>

<
/body> <
/html>

