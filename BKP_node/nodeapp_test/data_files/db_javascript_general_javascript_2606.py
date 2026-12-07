==============================
 javascript reverse a string  
==============================
function reverseString(s){      return s.split("").reverse().join("");  }  reverseString("Hello");//"olleH"
//more compact way:  "my example text".split("").reverse().join("");
return str.split("").reverse().join("");
"this is a test string".split("").reverse().join(""); //"gnirts tset a si siht"  // Or const reverse = str => [...str].reverse().join('');  // Or const reverse = str => str.split('').reduce((rev, char)=> `${char}${rev}`, '');  // Or const reverse = str => (str === '') ? '' : `${reverse(str.substr(1))}${str.charAt(0)}`;  // Example reverse('hello world');     // 'dlrow olleh'
const reverse = str => str.split('').reverse().join('');  reverse('hello world');      // Result: 'dlrow olleh' 
const reverse = str => [...str].reverse().join``; 
  
==============================
2606 at  Tue Oct 12 2021 13:30:34 GMT+0100 (GMT+01:00)
==============================
