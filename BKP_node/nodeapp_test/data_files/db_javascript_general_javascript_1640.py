==============================
 how to empty an element in javascript  
==============================
//using javascript document.getElementById(elementID).innerHTML = "";  //using JQuery $('#elementID').html('');
function clearBox(elementID) {     document.getElementById(elementID).innerHTML = ""; } //seems like there is no built in funciton's but in jquery  $(element).empty();
$("#yourDiv").html(""); // jQuery
  
==============================
1640 at  Tue Oct 12 2021 13:28:54 GMT+0100 (GMT+01:00)
==============================
