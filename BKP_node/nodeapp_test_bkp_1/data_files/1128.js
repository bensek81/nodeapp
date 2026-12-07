1128

Fri Oct 15 2021 11:21:46 GMT+0100 (GMT+01:00)

json html select

< !DOCTYPE html >
    <
    html >
    <
    body >

    <
    h2 > Make a drop down list based on JSON data. < /h2> <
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
    let text = "<select>"
    for (let x in myObj) {
        text += "<option>" + myObj[x].name;
    }
    text += "</select>"
    document.getElementById("demo").innerHTML = text;
}
xmlhttp.open("POST", "json_demo_html_table.php");
xmlhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
xmlhttp.send("x=" + dbParam); <
/script>

<
/body> <
/html>

