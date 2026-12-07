==============================
 jquery on 2 events  
==============================
$('#element').on('keyup keypress blur change', function(e) {     // e.type is the type of event fired }); 
// There are quite a few abstracted versions of the following $('element').on('event', function() { 	// Do something });  // Where 'event' is something such as 'click', 'hover' etc  // They are abstracted as seen below $('element').click(function(){ 	// Do something }); $('element').hover(function(){ 	// Do something });  // etc...
  
==============================
2975 at  Tue Oct 12 2021 13:31:10 GMT+0100 (GMT+01:00)
==============================
