==============================
 type of variable js  
==============================
var foo = "Hello"; console.log(typeof foo); // string
function doSomething(x) {   if(typeof(x) === 'string') {     alert('x is a string')   } else if(typeof(x) === 'number') {     alert('x is a number')   } }
// get type of variable  var number = 1 var string = 'hello world' var dict = {a: 1, b: 2, c: 3}  console.log(typeof number) // number console.log(typeof string) // string console.log(typeof dict)   // object
typeof operando
var x = 12345;  console.log(typeof x) // number x = 'string';  console.log(typeof x) // string x = { key: 'value' }; console.log(typeof x) // object
// You can use the built-in method 'typeof' in order to check the variable datatype  //examples:  typeof "hello" // "string"  //or var a = 1; typeof(a); //the output will be > 'number'
  
==============================
4576 at  Tue Oct 12 2021 13:33:53 GMT+0100 (GMT+01:00)
==============================
