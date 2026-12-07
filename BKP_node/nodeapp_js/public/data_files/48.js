48

Tue Oct 12 2021 12:26:04 GMT+0000 (temps universel coordonné)

 CHECK IF element is hidden jquery

.is(':visible') //Selects all elements that are visible.  if($('#yourDiv').is(':visible')){ 	//do stuff in here } //or $('#yourDiv:visible').callYourFunction();
    .is(':visible') //Selects all elements that are visible.  if($('#Div').is(':visible')){ 	// add whatever code you want to run here. }  $('#yourDiv:visible').callYourFunction();
// Checks CSS content for display:[none|block], ignores visibility:[true|false] $(element).is(":visible");  // The same works with hidden $(element).is(":hidden");
// Checks css for display:[none|block], ignores visibility:[true|false]  $(element).is(":hidden");

