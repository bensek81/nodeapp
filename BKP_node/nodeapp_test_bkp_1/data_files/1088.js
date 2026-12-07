1088

Fri Oct 15 2021 11:21:42 GMT+0100 (GMT+01:00)

js syntax case

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript is Case Sensitive < /h2>

    <
    p > Try to change lastName to lastname. < /p>

    <
    p id = "demo" > < /p>

    <
    script >
    let lastname, lastName;
lastName = "Doe";
lastname = "Peterson";
document.getElementById("demo").innerHTML = lastName; <
/script>

<
/body> <
/html>

