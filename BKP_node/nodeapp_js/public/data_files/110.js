110

Tue Oct 12 2021 12:26:11 GMT+0000 (temps universel coordonné)

 Get Theme from URL Parameter and enable CSS theme

var head = document.getElementsByTagName('HEAD')[0];
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
const theme = urlParams.get('theme') var link = document.createElement('link');
link.rel = 'stylesheet';
link.type = 'text/css';
link.href = 'src/css/themes/' + theme + '.css';
head.appendChild(link);
console.log(theme + " theme enabled!");

