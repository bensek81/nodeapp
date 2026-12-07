==============================
 javascript get local storage  
==============================
function get(){     var getJson = localStorage.getItem('key')     if(getJson){         arrayName = JSON.parse(getJson)     } }
// localStorage for objects, arrays or any data type var obj = { 	firstName: "Bob",     lastName: "Jeff",     age: 13 } localStorage.setItem("itemname", JSON.stringify(obj)); // Save the obj as string var item = JSON.parse(localStorage.getItem("itemname"));  // ^^ Parse string then set `item` as the obj
  var Item = localStorage.getItem('youritem');
var pull=JSON.parse(localStorage.getItem('data')) for(var i=0; i<pull.length; i++){     new arrayName(pull[i].AnyName, pull[i].AnyName, pull[i].AnyName)
JSON.parse(localStorage.getItem('user')).id
var pull=JSON.parse(localStorage.getItem('data')) for(var i=0; i<pull.length; i++){     new ConstrcterName(pull[i].AnyName, pull[i].AnyName, pull[i].AnyName) } for(var o=0; o<arrayName.length; o++){     ArrayName[o].getRandom();     ArrayName[o].showRow();
  
==============================
2343 at  Tue Oct 12 2021 13:30:07 GMT+0100 (GMT+01:00)
==============================
