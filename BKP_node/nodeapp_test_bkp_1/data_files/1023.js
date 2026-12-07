1023

Fri Oct 15 2021 11:21:36 GMT+0100 (GMT+01:00)

js object properties4

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript Object Properties < /h2> <
    p > Deleting object properties. < /p>

    <
    p id = "demo" > < /p>

    <
    script >
    const person = {
        firstname: "John",
        lastname: "Doe",
        age: 50,
        eyecolor: "blue"
    };

delete person.age;

document.getElementById("demo").innerHTML =
    person.firstname + " is " + person.age + " years old."; <
/script>

<
/body> <
/html>

