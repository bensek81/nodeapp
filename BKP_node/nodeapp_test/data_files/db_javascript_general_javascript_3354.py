==============================
 js scroll to bottom  
==============================
window.scrollTo(0,document.body.scrollHeight);
// To scroll to the bottom of a div const theElement = document.getElementById('elementID');  const scrollToBottom = (node) => { 	node.scrollTop = node.scrollHeight; }  scrollToBottom(theElement); // The specified node scrolls to the bottom.
$("#mydiv").scrollTop($("#mydiv")[0].scrollHeight);
  
==============================
3354 at  Tue Oct 12 2021 13:31:49 GMT+0100 (GMT+01:00)
==============================
