189

Tue Oct 12 2021 12:26:19 GMT+0000 (temps universel coordonné)

 Javascript run code after page load

//two ways of executing JS code after page is loaded, use "DOMContentLoaded" when able    document.addEventListener("DOMContentLoaded", function(){      //dom is fully loaded, but maybe waiting on images & css files  });    window.addEventListener("load", function(){      //everything is fully loaded, don't use me if you can use DOMContentLoaded  });
<
body onload = "script();" > < !--will call the
function script when the body is load-- >

