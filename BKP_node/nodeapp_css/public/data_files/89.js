89

Tue Oct 12 2021 11:50:06 GMT+0000 (temps universel coordonné)

 COOL css html title tag

< head > < title > My page title < /title> </head > < script > document.title = "My new title"; < /script> <
title > Title to appear in the browsers tab of the page < /title>
h1 {
    text - align: center;
    color: white;
    text - transform: uppercase;
    padding: 1 px;
    font - family: 'Raleway', cursive;
    font - weight: 100;
    position: relative;
    background: -webkit - linear - gradient(left, black, #eee, black);
    background: -moz - linear - gradient(left, black, #eee, black);
    background: -ms - linear - gradient(left, black, #eee, black);
    background: -o - linear - gradient(left, black, #eee, black);
}
h1: before {
    content: "";position: absolute;left: 50 % ;top: -50 px;width: 600 px;margin - left: -300 px;margin - top: -220 px;height: 600 px;background: -webkit - radial - gradient(50 % 50 % , ellipse closest - side, #444, black);   background: -moz-radial-gradient(50% 50%, ellipse closest-side, # 444, black);background: -ms - radial - gradient(50 % 50 % , ellipse closest - side, #444, black);   background: -o-radial-gradient(50% 50%, ellipse closest-side, # 444, black);z - index: -1;
}
h1 a {
    background: black;display: block;padding: 20 px;text - decoration: none;letter - spacing: 30 px;color: white;
}

