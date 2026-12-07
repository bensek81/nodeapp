1129

Fri Oct 15 2021 11:21:46 GMT+0100 (GMT+01:00)

json html table

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Make a table based on JSON data. < /h2>

    <
    p id = "demo" > < /p>

    <
    script >
    const dbParam = JSON.stringify({
        table: "customers",
        limit: 20
    });
const xmlhttp = new XMLHttpRequest();
xmlhttp.onload = function() {
    const myObj = JSON.parse(this.responseText);
    let text = "<table border='1'>"
    for (let x in myObj) {
        text += "<tr><td>" + myObj[x].name + "</td></tr>";
    }
    text += "</table>"
    document.getElementById("demo").innerHTML = text;
}
xmlhttp.open("POST", "json_demo_html_table.php");
xmlhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
xmlhttp.send("x=" + dbParam); <
/script>

<
/body> <
/html>

