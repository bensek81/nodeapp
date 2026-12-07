1153

Fri Oct 15 2021 11:21:48 GMT+0100 (GMT+01:00)

json stringify array

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Create a JSON string from a JavaScript array. < /h2> <
    p id = "demo" > < /p>

    <
    script >
    const arr = ["John", "Peter", "Sally", "Jane"];
const myJSON = JSON.stringify(arr);
document.getElementById("demo").innerHTML = myJSON; <
/script>

<
/body> <
/html>

