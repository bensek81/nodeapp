==============================
 add leading zeros to number javascript  
==============================
function padLeadingZeros(num, size) {      var s = num+"";      while (s.length < size) s = "0" + s;      return s;  }  padLeadingZeros(57, 3);// "057"  padLeadingZeros(57, 4); //"0057"
('0' + 11).slice(-2) // '11' ('0' + 4).slice(-2)  // '04'
const number = 5; console.log(number.toString().padStart(2, '0')); // expected output: "05"
const str1 = '5'; console.log(str1.padStart(2, '0')); // expected output: "05"
  
==============================
346 at  Tue Oct 12 2021 13:26:37 GMT+0100 (GMT+01:00)
==============================
