==============================
 javascript after dom ready  
==============================
//two ways of executing JS code after page is loaded, use "DOMContentLoaded" when able    document.addEventListener("DOMContentLoaded", function(){      //dom is fully loaded, but maybe waiting on images & css files  });    window.addEventListener("load", function(){      //everything is fully loaded, don't use me if you can use DOMContentLoaded  });
document.addEventListener("DOMContentLoaded", function(event) {     //we ready baby  });
  
==============================
2066 at  Tue Oct 12 2021 13:29:37 GMT+0100 (GMT+01:00)
==============================
