==============================
 unique objects in array javascript  
==============================
const array =   [     { "name": "Joe", "age": 17 },     { "name": "Bob", "age": 17 },     { "name": "Carl", "age": 35 }   ]  const key = 'age';  const arrayUniqueByKey = [...new Map(array.map(item =>   [item[key], item])).values()];  console.log(arrayUniqueByKey);     /*OUTPUT        [         { "name": "Bob", "age": 17 },         { "name": "Carl", "age": 35 }        ]    */   // Note: this will pick the last duplicated item in the list.
const data = [   { group: 'A', name: 'SD' },    { group: 'B', name: 'FI' },    { group: 'A', name: 'MM' },   { group: 'B', name: 'CO'} ]; const unique = [...new Set(data.map(item => item.group))]; // [ 'A', 'B']
//ES6 let array = [   { "name": "Joe", "age": 17 },   { "name": "Bob", "age": 17 },   { "name": "Carl", "age": 35 } ]; array.map(item => item.age)   .filter((value, index, self) => self.indexOf(value) === index)  > [17, 35]
const categories = ['General', 'Exotic', 'Extreme', 'Extreme', 'General' ,'Water', 'Extreme'] .filter((value, index, categoryArray) => categoryArray.indexOf(value) === index);  This will return an array that has the unique category names ['General', 'Exotic', 'Extreme', 'Water']  
function unique(array, propertyName) {    return array.filter((e, i) => array.findIndex(a => a[propertyName] === e[propertyName]) === i); } 
var flags = [], output = [], l = array.length, i; for( i=0; i<l; i++) {     if( flags[array[i].age]) continue;     flags[array[i].age] = true;     output.push(array[i].age); } 
  
==============================
4591 at  Tue Oct 12 2021 13:33:55 GMT+0100 (GMT+01:00)
==============================
