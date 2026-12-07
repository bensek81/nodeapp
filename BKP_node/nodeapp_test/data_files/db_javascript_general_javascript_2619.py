==============================
 javascript scroll to bottom  
==============================
window.scrollTo(0,document.body.scrollHeight);
// To scroll to the bottom of a div const theElement = document.getElementById('elementID');  const scrollToBottom = (node) => { 	node.scrollTop = node.scrollHeight; }  scrollToBottom(theElement); // The specified node scrolls to the bottom.
//scroll to the bottom of "#myDiv"  var myDiv = document.getElementById("myDiv");      myDiv.scrollTop = myDiv.scrollHeight;
  
==============================
2619 at  Tue Oct 12 2021 13:30:35 GMT+0100 (GMT+01:00)
==============================
