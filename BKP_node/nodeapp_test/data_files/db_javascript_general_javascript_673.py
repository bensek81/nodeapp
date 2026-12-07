==============================
 check element exist in jquery  
==============================
// Check if an element currently exists if ($('#element').length) {  }
if ($('.element').length) {   // there is at least one element matching the selector }
if ( $( "#myDiv" ).length ) {       $( "#myDiv" ).show();   }
$(function() {     var $button = $(".the_button");     alert (isStale($button));     $button.remove();     alert (isStale($button)); });      function isStale($elem) {     return $elem.closest("body").length > 0; };
  
==============================
673 at  Tue Oct 12 2021 13:27:11 GMT+0100 (GMT+01:00)
==============================
