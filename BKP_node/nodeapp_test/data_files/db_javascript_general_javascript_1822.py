==============================
 how to scroll down to the bottom of a div using javascript  
==============================
// To scroll to the bottom of a div const theElement = document.getElementById('elementID');  const scrollToBottom = (node) => { 	node.scrollTop = node.scrollHeight; }  scrollToBottom(theElement); // The specified node scrolls to the bottom.
//scroll to the bottom of "#myDiv"  var myDiv = document.getElementById("myDiv");      myDiv.scrollTop = myDiv.scrollHeight;
//For a smooth scroll using jQuery animate $('#DebugContainer').stop().animate({   scrollTop: $('#DebugContainer')[0].scrollHeight }, 800); 
  
==============================
1822 at  Tue Oct 12 2021 13:29:12 GMT+0100 (GMT+01:00)
==============================
