==============================
 javascript array unique values  
==============================
var arr = [55, 44, 65,1,2,3,3,34,5]; var unique = [...new Set(arr)]  //just  var unique = new Set(arr) wont be an array
// usage example: var myArray = ['a', 1, 'a', 2, '1']; var unique = myArray.filter((v, i, a) => a.indexOf(v) === i);   // unique is ['a', 1, 2, '1']
const myArray = ['a', 1, 'a', 2, '1']; const unique = [...new Set(myArray)]; // ['a', 1, 2, '1']
let uniqueItems = [...new Set(items)]
const myArray = [1,2,3,1,5,8,1,2,9,4]; const unique = [...new Set(myArray)]; // [1, 2, 3, 5, 8, 9, 4]  const myString = ["a","b","c","a","d","b"]; const uniqueString = [...new Set(myString)]; //["a", "b", "c", "d"]
let uniqueItems = [...new Set(items)] 
  
==============================
2083 at  Tue Oct 12 2021 13:29:39 GMT+0100 (GMT+01:00)
==============================
