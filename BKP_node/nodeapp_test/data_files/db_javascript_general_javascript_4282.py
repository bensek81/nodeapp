==============================
 reverse number javascript  
==============================
// Function to reverse Number function reverseNum(n) {   let r = n.toString().split('').reverse().join('');   return Math.sign(n) * parseInt(r); }  // Call reverseNum(-267); reverseNum(31522);  // Outputs -762 22513
function reverseInt(n) {   let reversed = n.toString().split("").reverse().join("");   //from string to integer   reversed = parseInt(reversed);    if (n < 0) {     return reversed * -1;   }    return reversed; }
function reverse_a_number(n) { 	n = n + ""; 	return n.split("").reverse().join(""); } console.log(reverse_a_number(32243)); 
function reverseInt(n) {   const reversed = n.toString().split("").reverse().join("");     return parseInt(reversed) * Math.sign(n); }
const reversedNum = num => parseFloat(num.toString().split('').reverse().join('')) * Math.sign(num)
  
==============================
4282 at  Tue Oct 12 2021 13:33:24 GMT+0100 (GMT+01:00)
==============================
