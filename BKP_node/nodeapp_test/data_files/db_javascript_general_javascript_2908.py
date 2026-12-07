==============================
 jquery get class name  
==============================
//jQuery get class name of element   var className=$('#myElementID').attr('class');  
var className = $('#sidebar').attr('class'); 
if ($(".Mandatory").length > 0) {     // Do stuff with $(".Mandatory")     $(".Mandatory").each(function() {         // "this" points to current item in looping through all elements with         // class="Mandatory"         $(this).doSomejQueryWithElement();     });  } 
if ($('.Mandatory').length > 0) {   //do your thing } 
$("input[type='submit']").click(function() {     if ($(".Mandatory").length > 0) {         // Do some code here     } }); 
$('.Mandatory').each(function(){   //do your thing }); 
  
==============================
2908 at  Tue Oct 12 2021 13:31:04 GMT+0100 (GMT+01:00)
==============================
