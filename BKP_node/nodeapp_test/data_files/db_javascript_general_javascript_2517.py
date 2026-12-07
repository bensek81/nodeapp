==============================
 javascript read query parameters  
==============================
// example url: https://mydomain.com/?fname=johnny&lname=depp const queryString = window.location.search; console.log(queryString); // ?fname=johnny&lname=depp  const urlParams = new URLSearchParams(queryString);  const firstName = urlParams.get('fname'); console.log(firstName); // johnny  const lastName = urlParams.get('lname'); console.log(lastName); // depp
function getUrlParameter(name) {     name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');     var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');     var results = regex.exec(location.search);     return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' ')); };
  
==============================
2517 at  Tue Oct 12 2021 13:30:25 GMT+0100 (GMT+01:00)
==============================
