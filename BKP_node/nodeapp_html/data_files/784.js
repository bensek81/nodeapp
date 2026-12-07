784

Mon Oct 04 2021 19:25:26 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to loop object javascript  ?

Object.entries(obj).forEach(([key, value]) => console.log(key, value));
var obj = {
    a: 1,
    b: 2,
    c: 3
};
for (const prop in obj) {
    console.log(`obj.${prop} = ${obj[prop]}`);
} // Salida: // "obj.a = 1" // "obj.b = 2" // "obj.c = 3"

