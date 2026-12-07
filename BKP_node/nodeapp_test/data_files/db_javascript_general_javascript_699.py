==============================
 check if string is valid object  
==============================
let myObject = { 	firstname: 'harry',   	lastname: 'potter' } //check the typeof if, boolean, object, string etc... console.log(typeof myObject); if(typeof myObject === 'object') { 	console.log('this is object'); }
function IsJsonString(str) {     try {         JSON.parse(str);     } catch (e) {         return false;     }     return true; }
//checks if is object, null val returns false  function isObject(val) {      if (val === null) { return false;}      return ( (typeof val === 'function') || (typeof val === 'object') );  }  var person = {"name":"Boby Snark"};  isObject(person);//true
  
==============================
699 at  Tue Oct 12 2021 13:27:14 GMT+0100 (GMT+01:00)
==============================
