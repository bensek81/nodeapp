1148

Fri Oct 15 2021 11:21:48 GMT+0100 (GMT+01:00)

json php db

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Get JSON Data from a PHP Server < /h2> <
    p > The JSON received from the PHP file: < /p>

    <
    p id = "demo" > < /p>

    <
    script >
    const dbParam = JSON.stringify({
        "limit": 10
    });

const xmlhttp = new XMLHttpRequest();
xmlhttp.onload = function() {
    document.getElementById("demo").innerHTML = this.responseText;
}
xmlhttp.open("GET", "json_demo_db.php?x=" + dbParam);
xmlhttp.send(); <
/script>

<
/body> <
/html>

