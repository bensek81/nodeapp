1102

Fri Oct 15 2021 11:21:43 GMT+0100 (GMT+01:00)

js typeof all

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > The JavaScript typeof Operator < /h2>

    <
    p > The typeof operator returns the type of a variable, object,
    function or expression. < /p>

    <
    p id = "demo" > < /p>

    <
    script >
    document.getElementById("demo").innerHTML =
    typeof "john" + "<br>" +
    typeof 3.14 + "<br>" +
    typeof NaN + "<br>" +
    typeof false + "<br>" +
    typeof [1, 2, 3, 4] + "<br>" +
    typeof {
        name: 'john',
        age: 34
    } + "<br>" +
    typeof new Date() + "<br>" +
    typeof
function() {} + "<br>" +
typeof myCar + "<br>" +
    typeof null; <
/script>

<
/body> <
/html>

