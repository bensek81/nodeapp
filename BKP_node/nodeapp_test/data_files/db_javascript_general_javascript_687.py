==============================
 check if element is visible jquery  
==============================
.is(':visible') //Selects all elements that are visible.  if($('#yourDiv').is(':visible')){ 	//do stuff in here } //or $('#yourDiv:visible').callYourFunction();
.is(':visible') //Selects all elements that are visible.  if($('#Div').is(':visible')){ 	// add whatever code you want to run here. }  $('#yourDiv:visible').callYourFunction();
// Checks css for display:[none|block], ignores visibility:[true|false]  $(element).is(":hidden");   
$('.eipC:visible').length   //or  $('.eipC').is(':visible').length 
$.fn.isInViewport = function() {var elementTop = $(this).offset().top;var elementBottom = elementTop + $(this).outerHeight();var viewportTop = $(window).scrollTop();var viewportBottom = viewportTop + $(window).height();return elementBottom > viewportTop && elementTop < viewportBottom;};
  
==============================
687 at  Tue Oct 12 2021 13:27:13 GMT+0100 (GMT+01:00)
==============================
