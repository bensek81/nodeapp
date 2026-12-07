1125

Fri Oct 15 2021 11:21:46 GMT+0100 (GMT+01:00)

json array loop in

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Looping an Array < /h2> <
    p id = "demo" > < /p>

    <
    script >
    const myJSON = '{"name":"John", "age":30, "cars":["Ford", "BMW", "Fiat"]}';
const myObj = JSON.parse(myJSON);

let text = "";
for (let i in myObj.cars) {
    text += myObj.cars[i] + ", ";
}

document.getElementById("demo").innerHTML = text; <
/script>

<
/body> <
/html>

