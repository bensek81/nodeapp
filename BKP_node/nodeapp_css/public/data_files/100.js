100

Tue Oct 12 2021 11:50:07 GMT+0000 (temps universel coordonné)

 CSS add bullets without using lists

style = "list-style-type:none;"
ul {
    list - style - type: none;
    padding: 0;
    margin: 0;
}
/* Manually Add Bullets to Elements in HTML Page*/
ul {
    position: relative;
}
ul li {
    list - style: none;
}
ul li::after {
    content: "";position: absolute;width: 10 px;height: 10 px;border - radius: 50 % ;background - color: #f00;top: 2 px;left: -8 px; /* + or - top and left according to your style, so that they look perfect*/
}

