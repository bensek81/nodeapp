==============================
 javascript screen size  
==============================
var w = window.innerWidth; var h = window.innerHeight;
const window {   width: window.innerWidth,   height: window.innerHeight }
window.screen.width //or just screen.width
window.screen.height; window.screen.width;
alert("Your screen resolution is: " + screen.width + "x" + screen.height)
var win = window,     doc = document,     docElem = doc.documentElement,     body = doc.getElementsByTagName('body')[0],     x = win.innerWidth || docElem.clientWidth || body.clientWidth,     y = win.innerHeight|| docElem.clientHeight|| body.clientHeight; alert(x + ' &times; ' + y);
  
==============================
2618 at  Tue Oct 12 2021 13:30:35 GMT+0100 (GMT+01:00)
==============================
