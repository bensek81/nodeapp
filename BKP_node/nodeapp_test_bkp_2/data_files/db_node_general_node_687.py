==============================
 frameworks  nodejs  nodejs array write to lines file  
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
687 at  Thu Oct 14 2021 20:41:40 GMT+0100 (GMT+01:00)
==============================
