1032

Mon Oct 04 2021 19:25:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript foreach get key and value  ?

myObject = {
    a: 1,
    b: 2,
    c: 3
} //es6 Object.entries(myObject).forEach(([key, value]) => {   console.log(key , value); // key ,value });  //es7 Object.keys(myObject).forEach(key => {     console.log(key , myObject[key]) // key , value })
Object.keys(obj).forEach(function(key) { // do something with obj[key] });

