==============================
 map object es6  
==============================
var myObject = { 'a': 1, 'b': 2, 'c': 3 };  Object.keys(myObject).map(function(key, index) {   myObject[key] *= 2; });  console.log(myObject); // => { 'a': 2, 'b': 4, 'c': 6 }
//map() methods returns a new array const data = {name: "laptop", brands: ["dell", "acer", "asus"]} let inside_data = data.brands.map((i) => { 	console.log(i); //dell acer asus });
import { map } from "ramda"  const double = x => x * 2;  const mappedObject = map(double, {x: 1, y: 2, z: 3}); //=> {x: 2, y: 4, z: 6}
  
==============================
3532 at  Tue Oct 12 2021 13:32:09 GMT+0100 (GMT+01:00)
==============================
