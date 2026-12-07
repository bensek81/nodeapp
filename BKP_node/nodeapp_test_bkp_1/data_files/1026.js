1026

Fri Oct 15 2021 11:21:36 GMT+0100 (GMT+01:00)

js objects create 1

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript Objects < /h2>

    <
    p id = "demo" > < /p>

    <
    script >
    // Create an object:
    const person = {
        firstName: "John",
        lastName: "Doe",
        age: 50,
        eyeColor: "blue"
    };

// Display some data from the object:
document.getElementById("demo").innerHTML =
    person.firstName + " is " + person.age + " years old."; <
/script>

<
/body> <
/html>

