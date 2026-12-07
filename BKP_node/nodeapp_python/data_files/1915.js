1915

Mon Oct 04 2021 19:28:08 GMT+0100 (GMT+01:00)

  code-examples  javascript  serialization and deserialization in javascript  ?

let simpleJSON = {
    "name": "John",
    "age": 30,
    "car": null
}; //serialization is converting an object to a string //...its useful when data is to be transmitted across a network let simpleString = JSON.stringify(simpleJSON); console.log(simpleString);  //deserialization is converting a string to an object console.log(JSON.parse(simpleString));

