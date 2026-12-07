==============================
 javascript format numbers with commas  
==============================
function numberWithCommas(x) {   return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function formatMoney(n) {     return "$ " + (Math.round(n * 100) / 100).toLocaleString(); }  n = 2123000; // =>2,123,000
function numberWithCommas(x) {     return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
var number = 3500;  console.log(new Intl.NumberFormat().format(number)); // &rarr; '3,500' if in US English locale 
var number = 3500;  console.log(number.toLocaleString());
x.toString().toLocaleString(); // x must be a number
  
==============================
2292 at  Tue Oct 12 2021 13:30:01 GMT+0100 (GMT+01:00)
==============================
