==============================
 loop json  
==============================
const p = {     "p1": "value1",     "p2": "value2",     "p3": "value3" };  for (let [key, value] of Object.entries(p)) {   console.log(`${key}: ${value}`); } 
var p = {     0: "value1",     "b": "value2",     key: "value3" };  for (var key of Object.keys(p)) {     console.log(key + " -> " + p[key]) }
  
==============================
3495 at  Tue Oct 12 2021 13:32:05 GMT+0100 (GMT+01:00)
==============================
