==============================
 filter array with unique objects javascript  
==============================
const array =   [     { "name": "Joe", "age": 17 },     { "name": "Bob", "age": 17 },     { "name": "Carl", "age": 35 }   ]  const key = 'age';  const arrayUniqueByKey = [...new Map(array.map(item =>   [item[key], item])).values()];  console.log(arrayUniqueByKey);     /*OUTPUT        [         { "name": "Bob", "age": 17 },         { "name": "Carl", "age": 35 }        ]    */   // Note: this will pick the last duplicated item in the list.
//ES6 let array = [   { "name": "Joe", "age": 17 },   { "name": "Bob", "age": 17 },   { "name": "Carl", "age": 35 } ]; array.map(item => item.age)   .filter((value, index, self) => self.indexOf(value) === index)  > [17, 35]
const unique = [...new Set(array.map(item => item.age))];
  
==============================
1198 at  Tue Oct 12 2021 13:28:09 GMT+0100 (GMT+01:00)
==============================
