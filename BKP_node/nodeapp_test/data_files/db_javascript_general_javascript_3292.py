==============================
 js on page loaded  
==============================
//two ways of executing JS code after page is loaded, use "DOMContentLoaded" when able    document.addEventListener("DOMContentLoaded", function(){      //dom is fully loaded, but maybe waiting on images & css files  });    window.addEventListener("load", function(){      //everything is fully loaded, don't use me if you can use DOMContentLoaded  });
window.onload = function() {   yourFunction(param1, param2); };
function codeAddress() {             alert('ok');         } window.onload = codeAddress;
  
==============================
3292 at  Tue Oct 12 2021 13:31:42 GMT+0100 (GMT+01:00)
==============================
