==============================
 onclick focus out jquery  
==============================
var focus = 0,   blur = 0; $( "p" )   .focusout(function() {     focus++;     $( "#focus-count" ).text( "focusout fired: " + focus + "x" );   })   .blur(function() {     blur++;     $( "#blur-count" ).text( "blur fired: " + blur + "x" );   });
  
==============================
3791 at  Tue Oct 12 2021 13:32:35 GMT+0100 (GMT+01:00)
==============================
