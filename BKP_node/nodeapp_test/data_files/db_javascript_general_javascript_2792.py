==============================
 jquery add class  
==============================
if ($( "#foo" ).hasClass('className')) { 	$( "#foo" ).removeClass( 'className'); } else {   $( "#foo" ).addClass( 'className'); }
$('some_element').addClass('some-class');  // You can add more than one class at one time $('some_element').addClass('some-class another-class yet-another-class');  // Even thought jQuery allows you to do this $('some_element').addClass('some-class').addClass('another-class').addClass('yet-another-class');  // That would be really wasteful, think of the planet! // But more importantly, your RAM // oh and those poor folks who be viewing your website
$("#elem").addClass("classname");
$( "p" ).addClass( "selected highlight" );
$( "p" ).addClass( "myClass yourClass" ); 
$("#my_id").attr("class", "my_new_class_name");
  
==============================
2792 at  Tue Oct 12 2021 13:30:52 GMT+0100 (GMT+01:00)
==============================
