==============================
 add comma to number javascript  
==============================
function numberWithCommas(x) {   return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
var n = 34523453.345 n.toLocaleString() "34,523,453.345" 
//ES6 Way const numberWithCommas = (x) => {   return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
value.toLocaleString() "1,000"
  
==============================
334 at  Tue Oct 12 2021 13:26:36 GMT+0100 (GMT+01:00)
==============================
