==============================
 javascript string reverse  
==============================
function reverseString(s){      return s.split("").reverse().join("");  }  reverseString("Hello");//"olleH"
//more compact way:  "my example text".split("").reverse().join("");
"this is a test string".split("").reverse().join(""); //"gnirts tset a si siht"  // Or const reverse = str => [...str].reverse().join('');  // Or const reverse = str => str.split('').reduce((rev, char)=> `${char}${rev}`, '');  // Or const reverse = str => (str === '') ? '' : `${reverse(str.substr(1))}${str.charAt(0)}`;  // Example reverse('hello world');     // 'dlrow olleh'
function reverseString(str) {     return str.split("").reverse().join(""); } reverseString("hello");
// hey buddy, here are different implementations, choose your favourite !!   // best implementation const reverse = (str) => str.split("").reverse().join("");   // explanation function reverse1(str) {   // turn string to array, each char of the string will be part of the   // array as an individual element   const arr = str.split("");    // swap all the indexes of the array   arr.reverse();    // join every element back together   const res = arr.join("");   return res; }   //  without using REVERSE method //  recursive function function reverse2(str) {   let res = "";   for (let i = 0; i < str.length; i++) res = str[i] + res;   return res; }   // using REDUCE ( high order array function ) function reverse3(str) {   return str.split("").reduce((output, char) => {   return char + output;   }, ""); }
function reverse(str){     let reversed = "";          for (var i = str.length - 1; i >= 0; i--){               reversed += str[i];      }        return reversed; }
  
==============================
2685 at  Tue Oct 12 2021 13:30:41 GMT+0100 (GMT+01:00)
==============================
