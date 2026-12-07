1136

Fri Oct 15 2021 11:21:47 GMT+0100 (GMT+01:00)

json object delete

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Delete JavaScript Object Properties < /h2>

    <
    p id = "demo" > < /p>

    <
    script >
    let x = "";
let myObj = {
    "name": "John",
    "age": 30,
    "cars": {
        "car1": "Ford",
        "car2": "BMW",
        "car3": "Fiat"
    }
}
delete myObj.cars.car2;

for (let i in myObj.cars) {
    x += myObj.cars[i] + "<br>";
}

document.getElementById("demo").innerHTML = x; <
/script>

<
/body> <
/html>

