==============================
 js document ready  
==============================
$( document ).ready(function() {     console.log( "ready!" ); }); 
document.addEventListener("DOMContentLoaded", function() {   // code });
//two ways of executing JS code after page is loaded, use "DOMContentLoaded" when able    document.addEventListener("DOMContentLoaded", function(){      //dom is fully loaded, but maybe waiting on images & css files  });    window.addEventListener("load", function(){      //everything is fully loaded, don't use me if you can use DOMContentLoaded  });
// A document ready block with JQery. $( document ).ready(function() {     // we ready for fire action with JQery. });   // A document ready block with javascript. document.addEventListener("DOMContentLoaded", function(event) {    // we ready for fire action with javascript. });
document.addEventListener("DOMContentLoaded", function(event) {     //we ready baby  });
// A jQuery( document ).ready() block. jQuery( document ).ready(function() {     console.log( "ready!" ); });
__code-examples__javascript__js_document_ready__?
$( document ).ready(function() {     console.log( "ready!" ); }); 
document.addEventListener("DOMContentLoaded", function() {   // code });
//two ways of executing JS code after page is loaded, use "DOMContentLoaded" when able    document.addEventListener("DOMContentLoaded", function(){      //dom is fully loaded, but maybe waiting on images & css files  });    window.addEventListener("load", function(){      //everything is fully loaded, don't use me if you can use DOMContentLoaded  });
// A document ready block with JQery. $( document ).ready(function() {     // we ready for fire action with JQery. });   // A document ready block with javascript. document.addEventListener("DOMContentLoaded", function(event) {    // we ready for fire action with javascript. });
document.addEventListener("DOMContentLoaded", function(event) {     //we ready baby  });
// A jQuery( document ).ready() block. jQuery( document ).ready(function() {     console.log( "ready!" ); });
  
==============================
3176 at  Tue Oct 12 2021 13:31:31 GMT+0100 (GMT+01:00)
==============================
