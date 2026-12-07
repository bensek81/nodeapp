==============================
 convert number to comma separated format javascript  
==============================
function numberWithCommas(x) {   return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
var n = 34523453.345 n.toLocaleString() "34,523,453.345" 
// Convert a number to a string with commas function numberWithCommas(x) {     return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","); }  // Convert a number to a string with commas taking into account decimal point function numberWithCommasDecimal(x) {     return x.toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ","); }
x.toString().toLocaleString(); // x must be a number
  
==============================
826 at  Tue Oct 12 2021 13:27:27 GMT+0100 (GMT+01:00)
==============================
