==============================
 javascript removing items looping through array  
==============================
var colors=["red","green","blue","yellow"];  //loop back-words through array when removing items like so:  for (var i = colors.length - 1; i >= 0; i--) {      if (colors[i] === "green" || colors[i] === "blue") {           colors.splice(i, 1);      }  }  //colors is now &Acirc; ["red", "yellow"]
  
==============================
2585 at  Tue Oct 12 2021 13:30:31 GMT+0100 (GMT+01:00)
==============================
