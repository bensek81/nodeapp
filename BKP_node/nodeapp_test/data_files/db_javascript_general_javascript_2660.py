==============================
 javascript sort object js  
==============================
const books = [   {id: 1, name: 'The Lord of the Rings'},   {id: 2, name: 'A Tale of Two Cities'},   {id: 3, name: 'Don Quixote'},   {id: 4, name: 'The Hobbit'} ]  books.sort((a,b) => (a.name > b.name) ? 1 : ((b.name > a.name) ? -1 : 0));
grossaryList = {   'bread': 1,   'apple': 6,   'milk': 1,    'orange': 3,   'broccoli': 2  }  return Object   .entries(grossaryList)   .sort((a,b) => b[1]-a[1])  //=> [['apple', 6],['orange', 3],['broccoli', 2],['bread',1],['milk', 1]]
var maxSpeed = {     car: 300,      bike: 60,      motorbike: 200,      airplane: 1000,     helicopter: 400,      rocket: 28800 }; var sortable = []; for (var vehicle in maxSpeed) {     sortable.push([vehicle, maxSpeed[vehicle]]); }  sortable.sort(function(a, b) {     return a[1] - b[1]; });  //[["bike", 60], ["motorbike", 200], ["car", 300], //["helicopter", 400], ["airplane", 1000], ["rocket", 28800]]
sort object by value javascript
  
==============================
2660 at  Tue Oct 12 2021 13:30:39 GMT+0100 (GMT+01:00)
==============================
