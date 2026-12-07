==============================
 javascript rupiah format  
==============================
const numb = 1000000; const format = numb.toString().split('').reverse().join(''); const convert = format.match(/\d{1,3}/g); const rupiah = 'Rp ' + convert.join('.').split('').reverse().join('')  console.log(rupiah)
const formatter = new Intl.NumberFormat('en-ID', {   style: 'currency',   currency: 'IDR' }).format(10000000) .replace(/[IDR]/gi, '') .replace(/(\.+\d{2})/, '') .trimLeft()  console.log(`Rp ${formatter}`)
  
==============================
2615 at  Tue Oct 12 2021 13:30:34 GMT+0100 (GMT+01:00)
==============================
