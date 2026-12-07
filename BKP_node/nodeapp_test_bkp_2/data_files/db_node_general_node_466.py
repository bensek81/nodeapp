==============================
 frameworks  nodejs  node get value from map  
==============================
let myMap = new Map();

myMap.set("key1", "value1");
myMap.set("key2", "value2");

console.log(myMap.has("key1")); // true
console.log(myMap.has("key2")); // true

console.log(myMap.get("key1")); // value1
console.log(myMap.get("key2")); // value2

// NOTE: DO NOT try to access map values using [].
// myMap["key1"] = "value1";  
==============================
466 at  Thu Oct 14 2021 20:40:52 GMT+0100 (GMT+01:00)
==============================
