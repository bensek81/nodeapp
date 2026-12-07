==============================
 get query param javascript  
==============================
const queryString = window.location.search; const parameters = new URLSearchParams(queryString); const value = parameters.get('key');
const urlParams = new URLSearchParams(window.location.search); const myParam = urlParams.get('myParam'); 
// example url: https://mydomain.com/?fname=johnny&lname=depp const urlParams = new URLSearchParams(window.location.search); const firstName = urlParams.get('fname'); // johnny
function getUrlParameter(name) {     name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');     var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');     var results = regex.exec(location.search);     return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' ')); };
  
==============================
1403 at  Tue Oct 12 2021 13:28:31 GMT+0100 (GMT+01:00)
==============================
