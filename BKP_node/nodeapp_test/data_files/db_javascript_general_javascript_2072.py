==============================
 javascript array foreach example  
==============================
const avengers = ['thor', 'captain america', 'hulk']; avengers.forEach((item, index)=>{ 	console.log(index, item) })
var items = ["item1", "item2", "item3"] var copie = [];  items.forEach(function(item){   copie.push(item); });
const array1 = ['a', 'b', 'c'];  array1.forEach(element => console.log(element));
///Simple One var a = ["a", "b", "c"]; a.forEach(function(entry) {     console.log(entry); });   ///Function  concept  var fruits = ["apple", "orange", "cherry"]; fruits.forEach(myFunction);  function myFunction(item, index) {   document.getElementById("demo").innerHTML += index + ":" + item + "<br>"; } 
const avengers = ['IronMan','thor', 'captain america', 'hulk']; avengers.forEach((item, index)=>{ 	console.log(index, item) })
let names = ['josh', 'joe', 'ben', 'dylan']; // index and sourceArr are optional, sourceArr == ['josh', 'joe', 'ben', 'dylan'] names.forEach((name, index, sourceArr) => { 	console.log(color, idx, sourceArr) });  // josh 0 ['josh', 'joe', 'ben', 'dylan'] // joe 1 ['josh', 'joe', 'ben', 'dylan'] // ben 2 ['josh', 'joe', 'ben', 'dylan'] // dylan 3 ['josh', 'joe', 'ben', 'dylan']
  
==============================
2072 at  Tue Oct 12 2021 13:29:38 GMT+0100 (GMT+01:00)
==============================
