==============================
 add zero in front of numbers javascript  
==============================
('0' + 11).slice(-2) // '11' ('0' + 4).slice(-2)  // '04'
function checkTime(i) {     if (i<10) {i = "0" + i};  // add zero in front of numbers < 10     return i; }
const str1 = '5'; console.log(str1.padStart(2, '0')); // expected output: "05"
  
==============================
356 at  Tue Oct 12 2021 13:26:38 GMT+0100 (GMT+01:00)
==============================
