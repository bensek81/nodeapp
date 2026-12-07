==============================
 how to loop object javascript  
==============================
Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );
var obj = {a: 1, b: 2, c: 3};  for (const prop in obj) {   console.log(`obj.${prop} = ${obj[prop]}`); }  // Salida: // "obj.a = 1" // "obj.b = 2" // "obj.c = 3"
  
==============================
1743 at  Tue Oct 12 2021 13:29:04 GMT+0100 (GMT+01:00)
==============================
