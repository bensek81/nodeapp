==============================
 js trigger click  
==============================
var element = document.getElementById('element'); element.click();
$( "#foo" ).on( "click", function() {   alert( $( this ).text() ); }); $( "#foo" ).trigger( "click" );  $( "#foo" ).on( "custom", function( event, param1, param2 ) {   alert( param1 + "\n" + param2 ); }); $( "#foo").trigger( "custom", [ "Custom", "Event" ] );
// On mouse-over, execute myFunction function myFunction() {   document.getElementById("myCheck").click(); } 
const body = document.body;  body.addEventListener('click', e => {   console.log('clicked body'); });  console.log('Using click()'); body.click();  console.log('Using dispatchEvent'); body.dispatchEvent(new Event('click'));
<form>   <input type="checkbox" id="myCheck" onmouseover="myFunction()" onclick="alert('click event occurred')"> </form>
<a href="#" target="_blank" onclick="javascript:Test("Test");">MSDN</a> 
  
==============================
3398 at  Tue Oct 12 2021 13:31:53 GMT+0100 (GMT+01:00)
==============================
