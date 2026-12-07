1154

Fri Oct 15 2021 11:21:48 GMT+0100 (GMT+01:00)

json stringify date

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JSON.stringify() converts date objects into strings. < /h2> <
    p id = "demo" > < /p>

    <
    script >
    const obj = {
        name: "John",
        today: new Date(),
        city: "New York"
    };
const myJSON = JSON.stringify(obj);
document.getElementById("demo").innerHTML = myJSON; <
/script>

<
/body> <
/html>

