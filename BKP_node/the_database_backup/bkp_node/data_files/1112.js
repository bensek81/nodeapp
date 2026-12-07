1112

Mon Oct 04 2021 19:26:09 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript map return array with distinc values  ?

//ES6 let array = [   { "name": "Joe", "age": 17 },   { "name": "Bob", "age": 17 },   { "name": "Carl", "age": 35 } ]; array.map(item => item.age)   .filter((value, index, self) => self.indexOf(value) === index)  > [17, 35]
const unique = [...new Set(array.map(item => item.age))];

