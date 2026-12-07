==============================
 javascript page load event  
==============================
//two ways of executing JS code after page is loaded, use "DOMContentLoaded" when able    document.addEventListener("DOMContentLoaded", function(){      //dom is fully loaded, but maybe waiting on images & css files  });    window.addEventListener("load", function(){      //everything is fully loaded, don't use me if you can use DOMContentLoaded  });
window.onload = function() {   // Some code }; 
window.onload = function() {   // Code here }
import domloaded from 'domloaded'; domloaded(() => { /* dom is loaded... */ });
  
==============================
2494 at  Tue Oct 12 2021 13:30:22 GMT+0100 (GMT+01:00)
==============================
