==============================
 javascript round to nearest 10  
==============================
Math.round(X);           // round X to an integer Math.round(10*X)/10;     // round X to tenths Math.round(100*X)/100;   // round X to hundredths Math.round(1000*X)/1000; // round X to thousandths
var rounded = Math.round(number / 10) * 10
function round5(x) {     return Math.ceil(x/5)*5; } 
round(12345.6789, 2) // 12345.68 round(12345.6789, 1) // 12345.7
function round(value, precision) {     var multiplier = Math.pow(10, precision || 0);     return Math.round(value * multiplier) / multiplier; }
function round100 (num1) {     return Math.round(num1/100)*100; }
  
==============================
2612 at  Tue Oct 12 2021 13:30:34 GMT+0100 (GMT+01:00)
==============================
