==============================
 sort objects in array js  
==============================
const books = [   {id: 1, name: 'The Lord of the Rings'},   {id: 2, name: 'A Tale of Two Cities'},   {id: 3, name: 'Don Quixote'},   {id: 4, name: 'The Hobbit'} ]  books.sort((a,b) => (a.name > b.name) ? 1 : ((b.name > a.name) ? -1 : 0));
var array = [   {name: "John", age: 34},   {name: "Peter", age: 54},   {name: "Jake", age: 25} ];  array.sort(function(a, b) {   return a.age - b.age; }); // Sort youngest first
function createDropDowns() {     for (const [key, val] of Object.entries($pgns["nmea2000"])) {       pgnList = [...pgnList, val];       fieldsList[val.title] = val.fields;       fieldsListOut[val.title] = val.fields;     }     pgnList.sort((a, b) =>       a.title > b.title ? 1 : b.title > a.title ? -1 : 0     ); }  pgnList = [   	{pgn: '065280', manufacturer: '161', title: 'Proprietary - Set Serial Number', fields: Array(6), route: '/nmea2000/data/{busNumber}/by_instance/{instance}/065280/{field}'} 	{pgn: '065280', manufacturer: '257', title: 'Engine Status Parameters, Dynamic', fields: Array(10), route: '/nmea2000/data/{busNumber}/by_instance/{instance}/065280/{field}'} 	{pgn: '065284', manufacturer: '257', title: 'Display Communication Status', fields: Array(12), route: '/nmea2000/data/{busNumber}/by_instance/{instance}/065284/{field}'} 	{pgn: '065289', manufacturer: '161', function: '1', title: 'Proprietary - Set Volume and Capacity', fields: Array(8), &hellip;} 	{pgn: '065289', manufacturer: '161', function: '2', title: 'Proprietary' } ]
list.sort((a, b) => (a.color > b.color) ? 1 : -1)
let orders = [   {      order: 'order 1', date: '2020/04/01_11:09:05'   },   {      order: 'order 2', date: '2020/04/01_10:29:35'   },   {      order: 'order 3', date: '2020/04/01_10:28:44'   } ];   console.log(orders);  orders.sort(function(a, b){   let dateA = a.date.toLowerCase();   let dateB = b.date.toLowerCase();   if (dateA < dateB)    {     return -1;   }       else if (dateA > dateB)   {     return 1;   }      return 0; });  console.log(orders);
const drinks1 = [ 	{name: 'lemonade', price: 90},  	{name: 'lime', price: 432},  	{name: 'peach', price: 23} ];  function sortDrinkByPrice(drinks) { 	return drinks.sort((a, b) => a.price - b.price); }
  
==============================
4450 at  Tue Oct 12 2021 13:33:41 GMT+0100 (GMT+01:00)
==============================
