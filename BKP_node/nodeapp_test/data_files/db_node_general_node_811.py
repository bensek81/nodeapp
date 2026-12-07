==============================
 frameworks  nodejs  nodejs reverse string  
==============================
function reverseString(s){
    return s.split("").reverse().join("");
}
reverseString("Hello");//"olleH""this is a test string".split("").reverse().join("");
//"gnirts tset a si siht"

// Or
const reverse = str => [...str].reverse().join('');

// Or
const reverse = str => str.split('').reduce((rev, char)=> `${char}${rev}`, '');

// Or
const reverse = str => (str === '') ? '' : `${reverse(str.substr(1))}${str.charAt(0)}`;

// Example
reverse('hello world');     // 'dlrow olleh'function reverseString(str) {
    return str.split("").reverse().join("");
}
reverseString("hello");  
==============================
811 at  Thu Oct 14 2021 20:41:54 GMT+0100 (GMT+01:00)
==============================
