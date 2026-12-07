==============================
 clear cookies js  
==============================
function deleteAllCookies() {     var cookies = document.cookie.split(";");      for (var i = 0; i < cookies.length; i++) {         var cookie = cookies[i];         var eqPos = cookie.indexOf("=");         var name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;         document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT";     } }  deleteAllCookies();
function deleteCookie(name) {   document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:01 GMT;'; }
//set the vvalue to EMPTY, and the date to an already PASSED one. document.cookie = "cookiename= ; expires = Thu, 01 Jan 1970 00:00:00 GMT"
document.cookie.split(";")   .forEach(function(c) {    	document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); }); 
  
==============================
734 at  Tue Oct 12 2021 13:27:18 GMT+0100 (GMT+01:00)
==============================
