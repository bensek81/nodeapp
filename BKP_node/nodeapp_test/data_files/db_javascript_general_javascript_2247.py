==============================
 javascript does key exist  
==============================
var person={"name":"Billy","age":20}  person.hasOwnProperty("name"); // true  person.hasOwnProperty("sex"); // false
if (obj.hasOwnProperty("key1")) {   ... }
var obj = { key: undefined }; obj["key"] !== undefined // false, but the key exists!
  
==============================
2247 at  Tue Oct 12 2021 13:29:55 GMT+0100 (GMT+01:00)
==============================
