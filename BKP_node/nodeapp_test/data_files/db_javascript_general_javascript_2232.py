==============================
 javascript difference between two arrays  
==============================
let difference = arr1.filter(x => !arr2.includes(x));
let difference = arr1.filter(x => !arr2.includes(x)); 
const equals = (a, b) => JSON.stringify(a) === JSON.stringify(b); let arr1 = ['1','2']; let arr2 = ['1','2']; equals(arr1,arr2)//this return false , if not equal then its return false
let difference = arr1                  .filter(x => !arr2.includes(x))                  .concat(arr2.filter(x => !arr1.includes(x))); 
function arrayDiff (a1, a2) {      var a = [], diff = [];      for (var i = 0; i < a1.length; i++) {          a[a1[i]] = true;      }      for (var i = 0; i < a2.length; i++) {          if (a[a2[i]]) {              delete a[a2[i]];          } else {              a[a2[i]] = true;          }      }      for (var k in a) {          diff.push(k);      }      return diff;  }  //usage:  console.log(arrayDiff(['red', 'white','green'], [ 'red','white', 'blue']));//["green", "blue"]
  
==============================
2232 at  Tue Oct 12 2021 13:29:54 GMT+0100 (GMT+01:00)
==============================
