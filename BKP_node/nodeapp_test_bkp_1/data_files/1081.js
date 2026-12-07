1081

Fri Oct 15 2021 11:21:41 GMT+0100 (GMT+01:00)

js string tolower

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript String Methods < /h2>

    <
    p > Convert string to lower
case : < /p>

<
button onclick = "myFunction()" > Try it < /button>

    <
    p id = "demo" > Hello World! < /p>

    <
    script >
    function myFunction() {
        let text = document.getElementById("demo").innerHTML;
        document.getElementById("demo").innerHTML =
            text.toLowerCase();
    } <
    /script>

    <
    /body> <
    /html>

