1165

Mon Oct 04 2021 19:26:18 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript remove item from array in loop  ?

var colors = ["red", "green", "blue", "yellow"]; //loop back-words through array when removing items like so:  for (var i = colors.length - 1; i >= 0; i--) {      if (colors[i] === "green" || colors[i] === "blue") {           colors.splice(i, 1);      }  }  //colors is now Â ["red", "yellow"]

