1142

Fri Oct 15 2021 11:21:47 GMT+0100 (GMT+01:00)

json object nested

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Access Nested JavaScript Objects < /h2> <
    p id = "demo" > < /p>

    <
    script >
    const myObj = {
        "name": "John",
        "age": 30,
        "cars": {
            "car1": "Ford",
            "car2": "BMW",
            "car3": "Fiat"
        }
    }
document.getElementById("demo").innerHTML = myObj.cars.car2; <
/script>

<
/body> <
/html>

