==============================
 array to set javascript  
==============================
const myArray = [1,2,3,1,5,8,1,2,9,4]; const unique = [...new Set(myArray)]; // [1, 2, 3, 5, 8, 9, 4]  const myString = ["a","b","c","a","d","b"]; const uniqueString = [...new Set(myString)]; //["a", "b", "c", "d"]
// Use to remove duplicate elements from the array   const numbers = [2,3,4,4,2,3,3,4,4,5,5,6,6,7,5,32,3,4,5]  //spreading numbers of the object into an array using the new operator console.log([...new Set(numbers)])   // [2, 3, 4, 5, 6, 7, 32]
return Array.from(new Set(this.posts.map(e => e.category)))
  
==============================
505 at  Tue Oct 12 2021 13:26:53 GMT+0100 (GMT+01:00)
==============================
