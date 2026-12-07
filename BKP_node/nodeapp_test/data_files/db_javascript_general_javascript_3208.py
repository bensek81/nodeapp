==============================
 js format price  
==============================
(12345.67).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');  // 12,345.67
formatPrice(value) {             let val = (value / 1).toFixed(2).replace('.', ',')             return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")         }
(12345.67).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');  // 12,345.67 
// Javascript has a number formatter (part of the Internationalization API).  const number = 123456.789;  // another example  console.log(new Intl.NumberFormat('ja-JP',  {   style: 'currency',   currency: 'BWP', }).format(number));  // MORE INFO ->  https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat  
  
==============================
3208 at  Tue Oct 12 2021 13:31:34 GMT+0100 (GMT+01:00)
==============================
