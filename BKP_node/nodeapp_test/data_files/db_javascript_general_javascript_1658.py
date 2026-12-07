==============================
 how to find unique elements in array in javascript  
==============================
var arr = [55, 44, 65,1,2,3,3,34,5]; var unique = [...new Set(arr)]  //just  var unique = new Set(arr) wont be an array
let a = ["1", "1", "2", "3", "3", "1"]; let unique = a.filter((item, i, ar) => ar.indexOf(item) === i); console.log(unique);
// usage example: var myArray = ['a', 1, 'a', 2, '1']; var unique = myArray.filter((v, i, a) => a.indexOf(v) === i);   // unique is ['a', 1, 2, '1']
const myArray = ['a', 1, 'a', 2, '1']; const unique = [...new Set(myArray)]; // ['a', 1, 2, '1']
let uniqueItems = [...new Set(items)]
// one liner solution to get a unique array by object id [{_id: 10},{_id: 20}, {_id: 20}].filter((item, i, ar) => ar.findIndex(each => each._id === item._id) === i)
  
==============================
1658 at  Tue Oct 12 2021 13:28:56 GMT+0100 (GMT+01:00)
==============================
