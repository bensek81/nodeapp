1131

Fri Oct 15 2021 11:21:46 GMT+0100 (GMT+01:00)

json jsonp

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Request JSON using the script tag < /h2> <
    p > The PHP file returns a call to a
function that will handle the JSON data. < /p> <
    p id = "demo" > < /p>

    <
    script >
    function myFunc(myObj) {
        document.getElementById("demo").innerHTML = myObj.name;
    } <
    /script>

    <
    script src = "demo_jsonp.php" > < /script>

    <
    /body> <
    /html>

