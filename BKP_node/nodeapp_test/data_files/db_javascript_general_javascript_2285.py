==============================
 javascript foreach get key and value  
==============================
myObject ={a:1,b:2,c:3}  //es6 Object.entries(myObject).forEach(([key, value]) => {   console.log(key , value); // key ,value });  //es7 Object.keys(myObject).forEach(key => {     console.log(key , myObject[key]) // key , value })
Object.keys(obj).forEach(function (key) {    // do something with obj[key] });
  
==============================
2285 at  Tue Oct 12 2021 13:30:00 GMT+0100 (GMT+01:00)
==============================
