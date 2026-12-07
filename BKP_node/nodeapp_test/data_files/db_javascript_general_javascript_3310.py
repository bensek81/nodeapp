==============================
 js query string  
==============================
const urlParams = new URLSearchParams(window.location.search); const myParam = urlParams.get('myParam');
function getUrlParameter(name) {     name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');     var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');     var results = regex.exec(location.search);     return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' ')); };
const querystring = require('querystring'); const url = "http://example.com/index.html?code=string&key=12&id=false"; const qs = "code=string&key=12&id=false";  console.log(querystring.parse(qs)); // > { code: 'string', key: '12', id: 'false' }  console.log(querystring.parse(url));
serialize = function(obj) {   var str = [];   for (var p in obj)     if (obj.hasOwnProperty(p)) {       str.push(encodeURIComponent(p) + "=" + encodeURIComponent(obj[p]));     }   return str.join("&"); }  console.log(serialize({   foo: "hi there",   bar: "100%" })); // foo=hi there&bar=100%
//Using query string to concat variable with string const txt = "My name is" console.log(`${txt} Paul`);
  
==============================
3310 at  Tue Oct 12 2021 13:31:44 GMT+0100 (GMT+01:00)
==============================
