==============================
 javascript check if elements of one array are in another  
==============================
const array1= ["cheese", "dough", "sauce", "pepperoni"] const array2= ["mozzarella", "peppers", "chicken", "cheese"]  const isIncluded =  array1.some(value => array2.includes(value)) // true  const values = array1.filter(value => array2.includes(value)) // "cheese"
const found = arr1.some(r=> arr2.includes(r))
const found = arr1.some(r=> arr2.indexOf(r) >= 0) 
  
==============================
2133 at  Tue Oct 12 2021 13:29:44 GMT+0100 (GMT+01:00)
==============================
