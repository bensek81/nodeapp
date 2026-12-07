==============================
 convert binary to decimal javascript  
==============================
var digit = parseInt(binary, 2);
let binary = 0001 parseInt(binary, 2) // returns 1
const binaryArrayToNumber = arr => {     let len = arr.length     let pow = []     let decimal = []     for(let i = 0; i <= len - 1; i++){         pow.unshift(i)     }     arr.forEach((x,index) => {         decimal.push(x*2**pow[index])     })     let toDecimal = decimal.reduce((acc, curr) => acc + curr, 0)     return toDecimal }; console.log(binaryArrayToNumber([1, 0, 1, 1]))
  
==============================
814 at  Tue Oct 12 2021 13:27:26 GMT+0100 (GMT+01:00)
==============================
