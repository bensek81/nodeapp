==============================
 sort array of object js  
==============================
const books = [   {id: 1, name: 'The Lord of the Rings'},   {id: 2, name: 'A Tale of Two Cities'},   {id: 3, name: 'Don Quixote'},   {id: 4, name: 'The Hobbit'} ]  books.sort((a,b) => (a.name > b.name) ? 1 : ((b.name > a.name) ? -1 : 0));
var array = [   {name: "John", age: 34},   {name: "Peter", age: 54},   {name: "Jake", age: 25} ];  array.sort(function(a, b) {   return a.age - b.age; }); // Sort youngest first
const list = [   { color: 'white', size: 'XXL' },   { color: 'red', size: 'XL' },   { color: 'black', size: 'M' } ]  var sortedArray = list.sort((a, b) => (a.color > b.color) ? 1 : -1)  // Result: //sortedArray: //{ color: 'black', size: 'M' } //{ color: 'red', size: 'XL' } //{ color: 'white', size: 'XXL' }
grossaryList = {   'bread': 1,   'apple': 6,   'milk': 1,    'orange': 3,   'broccoli': 2  }  return Object   .entries(grossaryList)   .sort((a,b) => b[1]-a[1])  //=> [['apple', 6],['orange', 3],['broccoli', 2],['bread',1],['milk', 1]]
list.sort((a, b) => (a.color > b.color) ? 1 : -1)
function sortObjectByKeys(o) {      return Object.keys(o).sort().reduce((r, k) => (r[k] = o[k], r), {});  }  var unsorted = {"c":"crane","b":"boy","a":"ant"};  var sorted=sortObjectByKeys(unsorted); //{a: "ant", b: "boy", c: "crane"}
  
==============================
4441 at  Tue Oct 12 2021 13:33:40 GMT+0100 (GMT+01:00)
==============================
