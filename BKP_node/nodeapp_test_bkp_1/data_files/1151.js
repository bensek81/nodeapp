1151

Fri Oct 15 2021 11:21:48 GMT+0100 (GMT+01:00)

json php simple

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Get JSON Data from a PHP Server < /h2> <
    p id = "demo" > < /p>

    <
    script >
    const xmlhttp = new XMLHttpRequest();

xmlhttp.onload = function() {
    const myObj = JSON.parse(this.responseText);
    document.getElementById("demo").innerHTML = myObj.name;
}
xmlhttp.open("GET", "demo_file.php");
xmlhttp.send(); <
/script>

<
/body> <
/html>

