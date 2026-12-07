==============================
 jquery check if element exists  
==============================
// Check if an element currently exists if ($('#element').length) {  }
$(document).ready(function() {     var $myDiv = $('#DivID');      if ( $myDiv.length){         //you can now reuse  $myDiv here, without having to select it again.     }   });
if ($('.element').length) {   // there is at least one element matching the selector }
if ( $( "#myDiv" ).length ) {       $( "#myDiv" ).show();   }
if ($(selector).length)
if ($("#myElementID").length){     //I exist  }
  
==============================
2837 at  Tue Oct 12 2021 13:30:57 GMT+0100 (GMT+01:00)
==============================
