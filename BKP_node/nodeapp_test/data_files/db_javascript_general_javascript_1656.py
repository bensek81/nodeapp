==============================
 how to find the key of an value in an object  
==============================
function getKeyByValue(object, value) {   return Object.keys(object).find(key => object[key] === value); }   const map = {"first" : "1", "second" : "2"}; console.log(getKeyByValue(map,"2"));
Object.keys(object).find(key => object[key] === value)
  
==============================
1656 at  Tue Oct 12 2021 13:28:56 GMT+0100 (GMT+01:00)
==============================
