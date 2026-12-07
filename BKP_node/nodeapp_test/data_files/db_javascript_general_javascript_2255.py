==============================
 javascript endswith  
==============================
"Hello world".endsWith("world");//true "Hello world".endsWith("Hello");//false
function endsWith(str, suffix) {      return str.indexOf(suffix, str.length - suffix.length) !== -1;  }    endsWith("hello young man","man");//true  endsWith("hello young man","boy");//false  
const s = 'I am going to become a FULL STACK JS Dev with Coderslang';  console.log(s.endsWith('lang'));             // true console.log(s.endsWith('LANG'));             // false
var str = "Hello world, welcome to the universe."; var n = str.endsWith("universe.");//returns true
function isJS(path) { 	return /jsx?$/.test(path) }
function solution(str, ending){   return str.indexOf(ending, str.length - ending.length) !== -1; }
  
==============================
2255 at  Tue Oct 12 2021 13:29:56 GMT+0100 (GMT+01:00)
==============================
