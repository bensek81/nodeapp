==============================
 find an object in an array of objects javascript  
==============================
let arr = [     { name:"string 1", value:"this", other: "that" },     { name:"string 2", value:"this", other: "that" } ];  let obj = arr.find(o => o.name === 'string 1');  console.log(obj);
const inventory = [   {name: 'apples', quantity: 2},   {name: 'cherries', quantity: 8}   {name: 'bananas', quantity: 0},   {name: 'cherries', quantity: 5}   {name: 'cherries', quantity: 15}    ];  const result = inventory.find( ({ name }) => name === 'cherries' );  console.log(result) // { name: 'cherries', quantity: 5 }
const inventory = [   {name: 'apples', quantity: 2},   {name: 'bananas', quantity: 0},   {name: 'cherries', quantity: 5} ];  function isCherries(fruit) {   return fruit.name === 'cherries' && fruit.name === 'bananas'; }  console.log(inventory.find(isCherries)); // { name: 'cherries', quantity: 5 }
function getByValue2(arr, value) {    var result  = arr.filter(function(o){return o.b == value;} );    return result? result[0] : null; // or undefined  } 
  
==============================
1200 at  Tue Oct 12 2021 13:28:10 GMT+0100 (GMT+01:00)
==============================
