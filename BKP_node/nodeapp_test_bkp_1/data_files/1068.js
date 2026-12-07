1068

Fri Oct 15 2021 11:21:40 GMT+0100 (GMT+01:00)

js regexp string search

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript Regular Expressions < /h2>

    <
    p > Search a string
for "w3Schools", and display the position of the match: < /p>

    <
    p id = "demo" > < /p>

    <
    script >
    let text = "Visit W3Schools!";
let n = text.search(/w3Schools/i);
document.getElementById("demo").innerHTML = n; <
/script>

<
/body> <
/html>

