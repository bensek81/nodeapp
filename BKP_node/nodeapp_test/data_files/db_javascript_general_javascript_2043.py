==============================
 javascript .split().reverse.join  
==============================
"this is a test string".split("").reverse().join(""); //"gnirts tset a si siht" //as a function function reverseString(string){ return string.split("").reverse().join("");} reverseString("test string"); //"gnirts tset"
function reverseString(s){      return s.split("").reverse().join("");  }  reverseString("Hello");//"olleH"
//more compact way:  "my example text".split("").reverse().join("");
return str.split("").reverse().join("");
"this is a test string".split("").reverse().join(""); //"gnirts tset a si siht"  // Or const reverse = str => [...str].reverse().join('');  // Or const reverse = str => str.split('').reduce((rev, char)=> `${char}${rev}`, '');  // Or const reverse = str => (str === '') ? '' : `${reverse(str.substr(1))}${str.charAt(0)}`;  // Example reverse('hello world');     // 'dlrow olleh'
"this is a test string".split("").reverse().join("");
  
==============================
2043 at  Tue Oct 12 2021 13:29:35 GMT+0100 (GMT+01:00)
==============================
