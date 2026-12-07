==============================
 Pick Random Value From Array  
==============================
var groceries = [ 'milk', 'coriander', 'cucumber', 'eggplant' ] let mygroceries = groceries[Math.floor(Math.random() * groceries.length)] console.log(mygroceries)//This gives you any string from groceries   
var myArray = [   "Apples",   "Bananas",   "Pears" ];  var randomItem = myArray[Math.floor(Math.random()*myArray.length)];
 javascriptCopyvar myArray = ['one', 'two', 'three', 'four', 'five']; var rand = Math.floor(Math.random()*myArray.length); var rValue = myArray[rand]; console.log(rValue) 
const months = ["January", "February", "March", "April", "May", "June", "July"];  const random = Math.floor(Math.random() * months.length); console.log(random, months[random]);
//Function to make it easier Array.prototype.random = function() {     return this[Math.floor((Math.random() * this.length))]; };  var colors = ["red","blue","green","yellow"]; var randomColor = colors.random();
  
==============================
229 at  Tue Oct 12 2021 13:26:24 GMT+0100 (GMT+01:00)
==============================
