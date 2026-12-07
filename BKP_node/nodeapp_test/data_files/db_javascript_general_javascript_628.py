==============================
 change favicon with javascript  
==============================
(function() {     var link = document.querySelector("link[rel*='icon']") || document.createElement('link');     link.type = 'image/x-icon';     link.rel = 'shortcut icon';     link.href = 'http://www.stackoverflow.com/favicon.ico';     document.getElementsByTagName('head')[0].appendChild(link); })();
(function() {    var link = document.querySelector("link[rel*='icon']") || document.createElement('link');    link.type = 'image/x-icon';    link.rel = 'shortcut icon';    link.href = 'https://'+window.prompt('Where is the favicon?','')+'/favicon.ico';    document.getElementsByTagName('head')[0].appendChild(link);})();
  
==============================
628 at  Tue Oct 12 2021 13:27:07 GMT+0100 (GMT+01:00)
==============================
