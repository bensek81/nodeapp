==============================
 format amount in javascript  
==============================
const formatToCurrency = amount => {   return "$" + amount.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, "$&,"); }; formatToCurrency(12.34546); //"$12.35" formatToCurrency(42345255.356); //"$42,345,255.36
function formatNumber(num) {   return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,') }  console.info(formatNumber(2665)) // 2,665 console.info(formatNumber(102665)) // 102,665 console.info(formatNumber(111102665)) // 111,102,665 console.info(formatNumber(1240.5)) // 1,240.5 console.info(formatNumber(1000240.5)) // 1,000,240.5
  
==============================
1268 at  Tue Oct 12 2021 13:28:16 GMT+0100 (GMT+01:00)
==============================
