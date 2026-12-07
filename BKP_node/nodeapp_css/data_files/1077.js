1077

Mon Oct 04 2021 19:26:04 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript if array key exists  ?

var person = {
    "name": "Billy",
    "age": 20
}
person.hasOwnProperty("name"); // true  person.hasOwnProperty("sex"); // false
if (obj.hasOwnProperty("key1")) {
    ...
}
"key" in obj // true, regardless of the actual value

