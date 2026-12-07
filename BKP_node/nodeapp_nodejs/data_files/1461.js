1461

Mon Oct 04 2021 19:27:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  js reload page 1024 breakpoint  ?

var ww = window.innerWidth,
    limit = 1025;
var refresh = function() {
    ww = window.innerWidth;
    var w = ww < limit ? (location.reload(true)) : (ww > limit ? (location.reload(true)) : ww = limit);
}
var tOut;
window.onresize = function() {
    var resW = window.innerWidth;
    clearTimeout(tOut);
    if ((ww > limit && resW < limit) || (ww < limit && resW > limit)) {
        tOut = setTimeout(refresh, 100);
    }
};

