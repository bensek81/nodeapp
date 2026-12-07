1141

Fri Oct 15 2021 11:21:47 GMT+0100 (GMT+01:00)

json object modify bracket

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    p > Modify object values using bracket notation: < /p>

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
myObj.cars["car2"] = "Mercedes";

for (let i in myObj.cars) {
    x += myObj.cars[i] + "<br>";
}

document.getElementById("demo").innerHTML = x; <
/script>

<
/body> <
/html>

