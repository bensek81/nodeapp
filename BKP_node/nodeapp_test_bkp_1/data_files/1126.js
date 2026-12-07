1126

Fri Oct 15 2021 11:21:46 GMT+0100 (GMT+01:00)

json array modify

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    p > Modify an array value of an object. < /p> <
    p id = "demo" > < /p>

    <
    script >
    let x = "";
const myObj = {
    "name": "John",
    "age": 30,
    "cars": ["Ford", "BMW", "Fiat"]
};

myObj.cars[1] = "Mercedes";

for (let i in myObj.cars) {
    x += myObj.cars[i] + "<br>";
}

document.getElementById("demo").innerHTML = x; <
/script>

<
/body> <
/html>

