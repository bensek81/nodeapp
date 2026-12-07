2110

Mon Oct 04 2021 19:28:31 GMT+0100 (GMT+01:00)

  code-examples  javascript  xml http request  ?

var xhttp = new XMLHttpRequest();
xhttp.onreadystatechange = function() {
        if (this.readyState == 4 && this.status == 200) { // Typical action to be performed when the document is ready:        document.getElementById("demo").innerHTML = xhttp.responseText;     } }; xhttp.open("GET", "filename", true); xhttp.send();
            function reqListener() {
                console.log(this.responseText);
            }
            var oReq = new XMLHttpRequest();
            oReq.onload = reqListener;
            oReq.open("GET", "http://www.example.org/example.txt");
            oReq.send();

            function httpGetAsync(url, callback) {
                var xmlHttp = new XMLHttpRequest();
                xmlHttp.onreadystatechange = function() {
                    if (xmlHttp.readyState == 4 && xmlHttp.status == 200) callback(xmlHttp.responseText);
                }
                xmlHttp.open("GET", url, true); // true for asynchronous    xmlHttp.send(null); }

