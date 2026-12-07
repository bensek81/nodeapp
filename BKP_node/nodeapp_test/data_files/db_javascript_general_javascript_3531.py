==============================
 map an array stack overflow  
==============================
var myObject = { 'a': 1, 'b': 2, 'c': 3 };  Object.keys(myObject).map(function(key, index) {   myObject[key] *= 2; });  console.log(myObject); // => { 'a': 2, 'b': 4, 'c': 6 }
[ {     "column": "parties",     "value": [cell value] }, {     "column": "star-speak",     "value": [cell value] } ]
var mapCell = function (row) {   return columns.map(     function(column) {       return {          column : column,          value : getColumnCell(row, column)       }     }   ) }
  
==============================
3531 at  Tue Oct 12 2021 13:32:09 GMT+0100 (GMT+01:00)
==============================
