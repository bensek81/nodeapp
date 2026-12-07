==============================
 how to number format in javascript  
==============================
function formatNumber(num) {   return num.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,') }  console.info(formatNumber(2665)) // 2,665 console.info(formatNumber(102665)) // 102,665 console.info(formatNumber(111102665)) // 111,102,665 console.info(formatNumber(1240.5)) // 1,240.5 console.info(formatNumber(1000240.5)) // 1,000,240.5
  
==============================
1768 at  Tue Oct 12 2021 13:29:07 GMT+0100 (GMT+01:00)
==============================
