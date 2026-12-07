1155

Fri Oct 15 2021 11:21:48 GMT+0100 (GMT+01:00)

json stringify function

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JSON.stringify() will remove any functions from an object. < /h2> <
    p id = "demo" > < /p>

    <
    script >
    const obj = {
        name: "John",
        age: function() {
            return 30;
        },
        city: "New York"
    };
const myJSON = JSON.stringify(obj);
document.getElementById("demo").innerHTML = myJSON; <
/script>

<
/body> <
/html>

