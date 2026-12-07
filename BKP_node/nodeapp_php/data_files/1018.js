1018

Mon Oct 04 2021 19:25:54 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript does key exist  ?

var person = {
    "name": "Billy",
    "age": 20
}
person.hasOwnProperty("name"); // true  person.hasOwnProperty("sex"); // false
if (obj.hasOwnProperty("key1")) {
    ...
}
var obj = {
    key: undefined
};
obj["key"] !== undefined // false, but the key exists!

