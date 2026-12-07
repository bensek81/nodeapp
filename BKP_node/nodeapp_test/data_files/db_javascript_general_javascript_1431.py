==============================
 get unique values from array of objects javascript  
==============================
const array =   [     { "name": "Joe", "age": 17 },     { "name": "Bob", "age": 17 },     { "name": "Carl", "age": 35 }   ]  const key = 'age';  const arrayUniqueByKey = [...new Map(array.map(item =>   [item[key], item])).values()];  console.log(arrayUniqueByKey);     /*OUTPUT        [         { "name": "Bob", "age": 17 },         { "name": "Carl", "age": 35 }        ]    */   // Note: this will pick the last duplicated item in the list.
const data = [   { group: 'A', name: 'SD' },    { group: 'B', name: 'FI' },    { group: 'A', name: 'MM' },   { group: 'B', name: 'CO'} ]; const unique = [...new Set(data.map(item => item.group))]; // [ 'A', 'B']
//ES6 let array = [   { "name": "Joe", "age": 17 },   { "name": "Bob", "age": 17 },   { "name": "Carl", "age": 35 } ]; array.map(item => item.age)   .filter((value, index, self) => self.indexOf(value) === index)  > [17, 35]
const unique = [...new Set(array.map(item => item.age))];
function toUniqueArray(a){      var newArr = [];      for (var i = 0; i < a.length; i++) {          if (newArr.indexOf(a[i]) === -1) {              newArr.push(a[i]);          }      }    return newArr;  }  var colors = ["red","red","green","green","green"];  var colorsUnique=toUniqueArray(colors); // ["red","green"]
function unique(array, propertyName) {    return array.filter((e, i) => array.findIndex(a => a[propertyName] === e[propertyName]) === i); } 
  
==============================
1431 at  Tue Oct 12 2021 13:28:34 GMT+0100 (GMT+01:00)
==============================
