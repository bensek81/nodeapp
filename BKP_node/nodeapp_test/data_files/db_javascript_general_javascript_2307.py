==============================
 javascript get all cookies  
==============================
var getCookies = function(){   var pairs = document.cookie.split(";");   var cookies = {};   for (var i=0; i<pairs.length; i++){     var pair = pairs[i].split("=");     cookies[(pair[0]+'').trim()] = unescape(pair.slice(1).join('='));   }   return cookies; }  var myCookies = getCookies(); console.log(myCookies);
let c = document.cookie.split(";").reduce( (ac, cv, i) => Object.assign(ac, {[cv.split('=')[0]]: cv.split('=')[1]}), {});  console.log(c);
  
==============================
2307 at  Tue Oct 12 2021 13:30:03 GMT+0100 (GMT+01:00)
==============================
