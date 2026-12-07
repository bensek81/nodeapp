==============================
 object to query string javascript  
==============================
const params = {lat: 35.681236, lng: 139.767125, zoom: 15}; new URLSearchParams(params).toString(); // "lat=35.681236&lng=139.767125&zoom=15"  // OR  const queryString = Object.keys(params).map(key => {   encodeURIComponent(key) + '=' + encodeURIComponent(params[key]) }).join('&');
const params = {foo:"Hi", bar:"there"} const queryString = new URLSearchParams(params).toString();  console.log(queryString); 
const queryString = Object.keys(params).map(key => {   encodeURIComponent(key) + '=' + encodeURIComponent(params[key]) }).join('&');
var queryString = Object.keys(params).map(key => key + '=' + params[key]).join('&');
function objectToQueryString(obj) {    var str = [];    for (var p in obj)      if (obj.hasOwnProperty(p)) {        str.push(encodeURIComponent(p) + "=" + encodeURIComponent(obj[p]));      }    return str.join("&");  }    var person = { first_name : "Marty",last_name : "Mcfly"};  var queryString=objectToQueryString(person); //"first_name=Marty&last_name=Mcfly"
 const queryString = new URLSearchParams(props.location.search); //or var queryString = Object.keys(params).map(key => key + '=' + params[key]).join('&'); //Extracting query String key value pairs for (let param of queryString.entries()) {       console.log(param); }
  
==============================
3774 at  Tue Oct 12 2021 13:32:34 GMT+0100 (GMT+01:00)
==============================
