==============================
 converting binary to text js  
==============================
function binaryAgent(str) {  var newBin = str.split(" "); var binCode = [];  for (i = 0; i < newBin.length; i++) {     binCode.push(String.fromCharCode(parseInt(newBin[i], 2)));   } return binCode.join(""); } binaryAgent('01000001 01110010 01100101 01101110 00100111 01110100'); //translates to "Aren't" 
  
==============================
830 at  Tue Oct 12 2021 13:27:28 GMT+0100 (GMT+01:00)
==============================
