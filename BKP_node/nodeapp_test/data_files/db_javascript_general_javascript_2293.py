==============================
 javascript friendly number format with commas  
==============================
function numberWithCommas(x) {   return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
//ES6 Way const numberWithCommas = (x) => {   return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
function numberWithCommas(x) {     return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
x.toString().toLocaleString(); // x must be a number
  
==============================
2293 at  Tue Oct 12 2021 13:30:01 GMT+0100 (GMT+01:00)
==============================
