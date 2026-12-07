==============================
 trigger click jquery  
==============================
$("document").ready(function() { 	$("button").trigger('click'); });
$("input").trigger("click");
$("selector").click(); //or $("selector").trigger("click");
$( "#foo" ).on( "click", function() {   alert( $( this ).text() ); }); $( "#foo" ).trigger( "click" );  $( "#foo" ).on( "custom", function( event, param1, param2 ) {   alert( param1 + "\n" + param2 ); }); $( "#foo").trigger( "custom", [ "Custom", "Event" ] );
  
==============================
4563 at  Tue Oct 12 2021 13:33:52 GMT+0100 (GMT+01:00)
==============================
