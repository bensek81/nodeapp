==============================
 js reload page 1024 breakpoint  
==============================
var ww = window.innerWidth, limit = 1025; var refresh = function() {   ww = window.innerWidth;   var w = ww < limit ? (location.reload(true)) :  ( ww > limit ? (location.reload(true)) : ww=limit ); } var tOut; window.onresize = function() {   var resW = window.innerWidth;   clearTimeout(tOut);   if ( (ww > limit && resW < limit) || (ww < limit && resW > limit) ) {     tOut = setTimeout(refresh, 100);   } };
  
==============================
3333 at  Tue Oct 12 2021 13:31:46 GMT+0100 (GMT+01:00)
==============================
