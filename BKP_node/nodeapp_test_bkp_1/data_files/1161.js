1161

Fri Oct 15 2021 11:21:49 GMT+0100 (GMT+01:00)

responsive mediaquery orientation

< !DOCTYPE html >
    <
    html >
    <
    head >
    <
    meta name = "viewport"
content = "width=device-width, initial-scale=1.0" >
    <
    style >
    body {
        background - color: lightgreen;
    }

@media only screen and(orientation: landscape) {
        body {
            background - color: lightblue;
        }
    } <
    /style> <
    /head> <
    body >

    <
    p > Resize the browser window.When the width of this document is larger than the height, the background color is "lightblue", otherwise it is "lightgreen". < /p>

    <
    /body> <
    /html>

