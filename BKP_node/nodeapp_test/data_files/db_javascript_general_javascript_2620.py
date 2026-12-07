==============================
 javascript scroll to bottom of div  
==============================
// To scroll to the bottom of a div const theElement = document.getElementById('elementID');  const scrollToBottom = (node) => { 	node.scrollTop = node.scrollHeight; }  scrollToBottom(theElement); // The specified node scrolls to the bottom.
//scroll to the bottom of "#myDiv"  var myDiv = document.getElementById("myDiv");      myDiv.scrollTop = myDiv.scrollHeight;
$("#mydiv").scrollTop($("#mydiv")[0].scrollHeight);
// if using jQuery function scrollSmoothToBottom (id) {    var div = document.getElementById(id);    $('#' + id).animate({       scrollTop: div.scrollHeight - div.clientHeight    }, 500); }  //pure JS function scrollToBottom (id) {    var div = document.getElementById(id);    div.scrollTop = div.scrollHeight - div.clientHeight; }
//For a smooth scroll using jQuery animate $('#DebugContainer').stop().animate({   scrollTop: $('#DebugContainer')[0].scrollHeight }, 800); 
  
==============================
2620 at  Tue Oct 12 2021 13:30:35 GMT+0100 (GMT+01:00)
==============================
