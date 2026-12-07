1017

Fri Oct 15 2021 11:21:35 GMT+0100 (GMT+01:00)

js object for in

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript For In Loop < /h2> <
    p > The
for in statement loops through the properties of an object: < /p>

    <
    p id = "demo" > < /p>

    <
    script >
    const person = {
        fname: "John",
        lname: "Doe",
        age: 25
    };

let txt = "";
for (let x in person) {
    txt += person[x] + " ";
}

document.getElementById("demo").innerHTML = txt; <
/script>

<
/body> <
/html>

