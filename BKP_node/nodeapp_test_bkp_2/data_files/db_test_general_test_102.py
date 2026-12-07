==============================
codegrepper nodejs nodejs array write to lines file  
==============================
let arr = ["a", "b", "c", "d", "e", "f"];

console.log(arr); // [ 'a', 'b', 'c', 'd', 'e', 'f' ]

console.log(arr.join('\n'));
// a
// b
// c
// d
// e
// f

let text = arr.join('\n');

fs.writeFileSync('modified.txt', text, "utf8");  
==============================
102 at  Thu Sep 30 2021 12:47:02 GMT+0100 (GMT+01:00)
==============================
