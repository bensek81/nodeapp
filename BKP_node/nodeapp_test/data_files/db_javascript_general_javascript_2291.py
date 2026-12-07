==============================
 javascript format number as currency  
==============================
const formatToCurrency = amount => {   return "$" + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, "$&,"); }; formatToCurrency(12.34546); //"$12.35" formatToCurrency(42345255.356); //"$42,345,255.36
function formatToCurrency(amount){     return (amount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');  } formatToCurrency(12.34546); //"12.35" formatToCurrency(42345255.356); //"42,345,255.36"
(12345.67).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');  // 12,345.67
const formatter = new Intl.NumberFormat('en-US', {   style: 'currency',   currency: 'USD',   minimumFractionDigits: 2 })  formatter.format(1000) // "$1,000.00" formatter.format(10) // "$10.00" formatter.format(123233000) // "$123,233,000.00"
// Create our number formatter. var formatter = new Intl.NumberFormat('en-US', {   style: 'currency',   currency: 'USD', });  formatter.format(2500); /* $2,500.00 */
// Javascript has a number formatter (part of the Internationalization API).  const number = 123456.789;  // another example  console.log(new Intl.NumberFormat('ja-JP',  {   style: 'currency',   currency: 'BWP', }).format(number));  // MORE INFO ->  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat  
  
==============================
2291 at  Tue Oct 12 2021 13:30:01 GMT+0100 (GMT+01:00)
==============================
