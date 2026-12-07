==============================
 get window size javascript  
==============================
const window {   width: window.innerWidth,   height: window.innerHeight }
// better than using window.innerWidth / window.innerHeight  // because of scrollbars const client = {       width: document.documentElement.clientWidth,       height: document.documentElement.clientHeight }
window.screen.width //or just screen.width
var win = window,     doc = document,     docElem = doc.documentElement,     body = doc.getElementsByTagName('body')[0],     x = win.innerWidth || docElem.clientWidth || body.clientWidth,     y = win.innerHeight|| docElem.clientHeight|| body.clientHeight; alert(x + ' &times; ' + y);
// Size of browser viewport. $(window).height(); $(window).width();  // Size of HTML document (same as pageHeight/pageWidth in screenshot). $(document).height(); $(document).width();
<p id="demo"></p>  <script> document.getElementById("demo").innerHTML =  "Screen width is " + screen.width; </script>
  
==============================
1443 at  Tue Oct 12 2021 13:28:35 GMT+0100 (GMT+01:00)
==============================
