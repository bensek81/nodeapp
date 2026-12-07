==============================
 Get Theme from URL Parameter and enable CSS theme  
==============================
var head = document.getElementsByTagName('HEAD')[0];    const queryString = window.location.search; const urlParams = new URLSearchParams(queryString);  const theme = urlParams.get('theme')  var link = document.createElement('link'); link.rel = 'stylesheet'; link.type = 'text/css'; link.href = 'src/css/themes/' + theme + '.css';    head.appendChild(link); 		 console.log(theme + " theme enabled!");
  
==============================
226 at  Mon Oct 11 2021 12:22:20 GMT+0100 (GMT+01:00)
==============================
