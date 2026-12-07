1016

Fri Oct 15 2021 11:21:35 GMT+0100 (GMT+01:00)

js object create new

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript Objects < /h2> <
    p > Creating a JavaScript Object: < /p>

    <
    p id = "demo" > < /p>

    <
    script >
    const person = new Object();
person.firstName = "John";
person.lastName = "Doe";
person.age = 50;
person.eyeColor = "blue";

document.getElementById("demo").innerHTML =
    person.firstName + " is " + person.age + " years old."; <
/script>

<
/body> <
/html>

