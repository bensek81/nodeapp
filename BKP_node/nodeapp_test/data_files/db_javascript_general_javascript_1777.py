==============================
 how to prevent ajax from call twice  
==============================
$(element).off('click').on('click', function() {     // function body }); 
$(element).off().on('click', function() {     // function body }); 
var ajaxLoading = false; $(document).ready(function() {     $('#ajaxRequestor').click(function(e) {         e.preventDefault();         if(!ajaxLoading) {             ajaxLoading = true;             $('#ajaxContentPlaceholder').load('/path/to/content.html',                  function() {                      ajaxLoading = false;                 }             );         }     }); }); 
  
==============================
1777 at  Tue Oct 12 2021 13:29:08 GMT+0100 (GMT+01:00)
==============================
