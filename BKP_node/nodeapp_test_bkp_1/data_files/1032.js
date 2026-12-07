1032

Fri Oct 15 2021 11:21:37 GMT+0100 (GMT+01:00)

js objects properties 2

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript Objects < /h2>

    <
    p > There are two different ways to access an object property. < /p>

    <
    p > You can use person.property or person["property"]. < /p>

    <
    p id = "demo" > < /p>

    <
    script >
    // Create an object:
    const person = {
        firstName: "John",
        lastName: "Doe",
        id: 5566
    };

// Display some data from the object:
document.getElementById("demo").innerHTML =
    person["firstName"] + " " + person["lastName"]; <
/script>

<
/body> <
/html>

