25

Thu Oct 14 2021 19:39:44 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  How to change htm h1 from nodejs

< html >
    <
    head > < /head> <
    body >
    <
    h1 > < /h1> <
    script src = 'test.js' > < /script>      <
    /body> <
    /html>
let h1 = document.getElementsByTagName('h1')[0];
h1.innerHTML = "Hello";

