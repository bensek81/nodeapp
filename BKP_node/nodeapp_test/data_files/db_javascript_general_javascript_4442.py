==============================
 sort array with objects  
==============================
const books = [   {id: 1, name: 'The Lord of the Rings'},   {id: 2, name: 'A Tale of Two Cities'},   {id: 3, name: 'Don Quixote'},   {id: 4, name: 'The Hobbit'} ]  books.sort((a,b) => (a.name > b.name) ? 1 : ((b.name > a.name) ? -1 : 0));
var array = [   {name: "John", age: 34},   {name: "Peter", age: 54},   {name: "Jake", age: 25} ];  array.sort(function(a, b) {   return a.age - b.age; }); // Sort youngest first
const list = [   { color: 'white', size: 'XXL' },   { color: 'red', size: 'XL' },   { color: 'black', size: 'M' } ]  var sortedArray = list.sort((a, b) => (a.color > b.color) ? 1 : -1)  // Result: //sortedArray: //{ color: 'black', size: 'M' } //{ color: 'red', size: 'XL' } //{ color: 'white', size: 'XXL' }
let orders = [   {      order: 'order 1', date: '2020/04/01_11:09:05'   },   {      order: 'order 2', date: '2020/04/01_10:29:35'   },   {      order: 'order 3', date: '2020/04/01_10:28:44'   } ];   console.log(orders);  orders.sort(function(a, b){   let dateA = a.date.toLowerCase();   let dateB = b.date.toLowerCase();   if (dateA < dateB)    {     return -1;   }       else if (dateA > dateB)   {     return 1;   }      return 0; });  console.log(orders);
const drinks1 = [ 	{name: 'lemonade', price: 90},  	{name: 'lime', price: 432},  	{name: 'peach', price: 23} ];  function sortDrinkByPrice(drinks) { 	return drinks.sort((a, b) => a.price - b.price); }
  cars.sort(function(a, b){return a.year - b.year}); 
  
==============================
4442 at  Tue Oct 12 2021 13:33:40 GMT+0100 (GMT+01:00)
==============================
