1120

Fri Oct 15 2021 11:21:45 GMT+0100 (GMT+01:00)

json ajax

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Fetch a JSON file with XMLHttpRequest < /h2> <
    p id = "demo" > < /p>

    <
    script >
    const xmlhttp = new XMLHttpRequest();
xmlhttp.onload = function() {
    const myObj = JSON.parse(this.responseText);
    document.getElementById("demo").innerHTML = myObj.name;
}
xmlhttp.open("GET", "json_demo.txt");
xmlhttp.send(); <
/script>

<
/body> <
/html>

