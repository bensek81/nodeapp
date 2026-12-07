==============================
 alphabetical order array javascript  
==============================
arr.sort(function(a, b) {     return a === b ? 0 : a < b ? -1 : 1;   });
users.sort((a, b) => a.firstname.localeCompare(b.firstname))
var items = ['r&eacute;serv&eacute;', 'premier', 'communiqu&eacute;', 'caf&eacute;', 'adieu', '&eacute;clair']; items.sort((a, b) =>    a.localeCompare(b)//using String.prototype.localCompare() );
                                     let numbers = [0, 1, 2, 3, 10, 20, 30]; numbers.sort((a, b) => a - b);  console.log(numbers);
users.sort(function(a, b){     if(a.firstname < b.firstname) { return -1; }     if(a.firstname > b.firstname) { return 1; }     return 0; }) 
//sorts arrays of numbers function myFunction() {   points.sort(function(a, b){return a-b});   document.getElementById("demo").innerHTML = points; }
  
==============================
412 at  Tue Oct 12 2021 13:26:44 GMT+0100 (GMT+01:00)
==============================
