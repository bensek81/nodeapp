==============================
 pick a random element from an array javascript  
==============================
var items = ['Yes', 'No', 'Maybe']; var item = items[Math.floor(Math.random() * items.length)];
var colors = ["red","blue","green","yellow"];  var randomColor = colors[Math.floor(Math.random()*colors.length)]; //pluck a random color  
var myArray = [   "Apples",   "Bananas",   "Pears" ];  var randomItem = myArray[Math.floor(Math.random()*myArray.length)];
 const arr = myArray       .map((a) => ({sort: Math.random(), value: a}))       .sort((a, b) => a.sort - b.sort)       .map((a) => a.value)
  
==============================
3855 at  Tue Oct 12 2021 13:32:42 GMT+0100 (GMT+01:00)
==============================
