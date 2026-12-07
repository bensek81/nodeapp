1021

Fri Oct 15 2021 11:21:36 GMT+0100 (GMT+01:00)

js object properties2

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript Object Properties < /h2> <
    p > Access a property with["property"]: < /p>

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

document.getElementById("demo").innerHTML = person["firstname"] + " is " + person["age"] + " years old."; <
/script>

<
/body> <
/html>

