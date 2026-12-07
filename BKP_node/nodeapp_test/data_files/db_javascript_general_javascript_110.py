==============================
 Get Theme from URL Parameter and enable CSS theme  
==============================
var head = document.getElementsByTagName('HEAD')[0];    const queryString = window.location.search; const urlParams = new URLSearchParams(queryString);  const theme = urlParams.get('theme')  var link = document.createElement('link'); link.rel = 'stylesheet'; link.type = 'text/css'; link.href = 'src/css/themes/' + theme + '.css';    head.appendChild(link); 		 console.log(theme + " theme enabled!");
  
==============================
110 at  Tue Oct 12 2021 13:26:11 GMT+0100 (GMT+01:00)
==============================
