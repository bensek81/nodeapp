1086

Fri Oct 15 2021 11:21:42 GMT+0100 (GMT+01:00)

js switch

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > JavaScript
switch < /h2>

<
p id = "demo" > < /p>

    <
    script >
    let day;
switch (new Date().getDay()) {
    case 0:
        day = "Sunday";
        break;
    case 1:
        day = "Monday";
        break;
    case 2:
        day = "Tuesday";
        break;
    case 3:
        day = "Wednesday";
        break;
    case 4:
        day = "Thursday";
        break;
    case 5:
        day = "Friday";
        break;
    case 6:
        day = "Saturday";
}
document.getElementById("demo").innerHTML = "Today is " + day; <
/script>

<
/body> <
/html>

