==============================
 javascript length of number  
==============================
x.toString().length // x is a number
var number = 773;  number.toString().length;
var num = 1234 number.toString().length; // 4
var num = 1024, str = num.toString(), len = str.length;  console.log(len); 
export function numberLength(number) { 	let length = 0; 	let n = Math.abs(number); 	do { 		n /= 10; 		length++; 	} while (n >= 1); 	return length; }  export default numberLength;
  
==============================
2426 at  Tue Oct 12 2021 13:30:15 GMT+0100 (GMT+01:00)
==============================
