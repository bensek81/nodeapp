1067

Fri Oct 15 2021 11:21:40 GMT+0100 (GMT+01:00)

js regexp string replace

< !DOCTYPE html >
    <
    html >

    <
    body >

    <
    h2 > JavaScript String Methods < /h2>

    <
    p > Replace "Microsoft"
with "W3Schools" in the paragraph below: < /p>

    <
    button onclick = "myFunction()" > Try it < /button>

    <
    p id = "demo" > Please visit Microsoft! < /p>

    <
    script >
    function myFunction() {
        let text = document.getElementById("demo").innerHTML;
        document.getElementById("demo").innerHTML =
            text.replace(/microsoft/i, "W3Schools");
    } <
    /script>

    <
    /body> <
    /html>

