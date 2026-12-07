1137

Fri Oct 15 2021 11:21:47 GMT+0100 (GMT+01:00)

json object dot

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Access a JavaScript Object < /h2> <
    p id = "demo" > < /p>

    <
    script >
    const myJSON = '{"name":"John", "age":30, "car":null}';
const myObj = JSON.parse(myJSON);
document.getElementById("demo").innerHTML = myObj.name; <
/script>

<
/body> <
/html>

