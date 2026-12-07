1122

Fri Oct 15 2021 11:21:45 GMT+0100 (GMT+01:00)

json array access

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Access Array Values < /h2> <
    p id = "demo" > < /p>

    <
    script >
    const myJSON = '{"name":"John", "age":30, "cars":["Ford", "BMW", "Fiat"]}';
const myObj = JSON.parse(myJSON);

document.getElementById("demo").innerHTML = myObj.cars[0]; <
/script>

<
/body> <
/html>

