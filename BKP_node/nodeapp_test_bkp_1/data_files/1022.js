1022

Fri Oct 15 2021 11:21:36 GMT+0100 (GMT+01:00)

js object properties3

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript Object Properties < /h2> <
    p > Add a new property to an existing object: < /p>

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

person.nationality = "English";
document.getElementById("demo").innerHTML =
    person.firstname + " is " + person.nationality + "."; <
/script>

<
/body> <
/html>

