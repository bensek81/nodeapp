1100

Fri Oct 15 2021 11:21:43 GMT+0100 (GMT+01:00)

js try catch

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript Error Handling < /h2>

    <
    p > This example demonstrates how to use < b >
    catch < /b> to diplay an error.</p >

    <
    p id = "demo" > < /p>

    <
    script >
    try {
        adddlert("Welcome guest!");
    }
catch (err) {
    document.getElementById("demo").innerHTML = err.message;
} <
/script>

<
/body> <
/html>

