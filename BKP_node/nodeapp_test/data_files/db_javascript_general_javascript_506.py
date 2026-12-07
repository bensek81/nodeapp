==============================
 array unique values javascript  
==============================
var arr = [55, 44, 65,1,2,3,3,34,5]; var unique = [...new Set(arr)]  //just  var unique = new Set(arr) wont be an array
// usage example: var myArray = ['a', 1, 'a', 2, '1']; var unique = myArray.filter((v, i, a) => a.indexOf(v) === i);   // unique is ['a', 1, 2, '1']
const myArray = ['a', 1, 'a', 2, '1']; const unique = [...new Set(myArray)]; // ['a', 1, 2, '1']
let uniqueItems = [...new Set(items)]
function onlyUnique(value, index, self) {   return self.indexOf(value) === index; }  // usage example: var a = ['a', 1, 'a', 2, '1']; var unique = a.filter(onlyUnique);  console.log(unique); // ['a', 1, 2, '1']
let uniqueItems = [...new Set(items)] 
  
==============================
506 at  Tue Oct 12 2021 13:26:53 GMT+0100 (GMT+01:00)
==============================
