==============================
 javascript find unique values in array  
==============================
var arr = [55, 44, 65,1,2,3,3,34,5]; var unique = [...new Set(arr)]  //just  var unique = new Set(arr) wont be an array
let a = ["1", "1", "2", "3", "3", "1"]; let unique = a.filter((item, i, ar) => ar.indexOf(item) === i); console.log(unique);
// usage example: var myArray = ['a', 1, 'a', 2, '1']; var unique = myArray.filter((v, i, a) => a.indexOf(v) === i);   // unique is ['a', 1, 2, '1']
const myArray = ['a', 1, 'a', 2, '1']; const unique = [...new Set(myArray)]; // ['a', 1, 2, '1']
let uniqueItems = [...new Set(items)]
const categories = ['General', 'Exotic', 'Extreme', 'Extreme', 'General' ,'Water', 'Extreme'] .filter((value, index, categoryArray) => categoryArray.indexOf(value) === index);  This will return an array that has the unique category names ['General', 'Exotic', 'Extreme', 'Water']  
  
==============================
2275 at  Tue Oct 12 2021 13:30:00 GMT+0100 (GMT+01:00)
==============================
