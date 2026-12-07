==============================
 get url query params js  
==============================
const queryString = window.location.search; const parameters = new URLSearchParams(queryString); const value = parameters.get('key');
const urlParams = new URLSearchParams(window.location.search); const myParam = urlParams.get('myParam'); 
const urlParams = new URLSearchParams(window.location.search); const myParam = urlParams.get('myParam');
const queryString = window.location.href; const parameters = new URLSearchParams(queryString); const value = parameters.get('key');
function getUrlParameter(name) {     name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');     var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');     var results = regex.exec(location.search);     return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' ')); };
// Get query string from url const href = 'http://localhost:8080/sign-up?ref=devjohndoe' const referral_token = new URL(href).search.split('?ref=').pop(); console.log(referral_token);
  
==============================
1433 at  Tue Oct 12 2021 13:28:34 GMT+0100 (GMT+01:00)
==============================
