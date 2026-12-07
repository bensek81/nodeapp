1055

Mon Oct 04 2021 19:26:02 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript get random array value  ?

//get random value from array  var colors = ["red","blue","green","yellow"];  var randColor = colors[Math.floor(Math.random() * colors.length)];  
var colors = ["red", "blue", "green", "yellow"];
var randomColor = colors[Math.floor(Math.random() * colors.length)]; //pluck a random color  
var myArray = ["Apples", "Bananas", "Pears"];
var randomItem = myArray[Math.floor(Math.random() * myArray.length)];
const rnd = (arr) => {
    return arr[Math.floor(Math.random() * arr.length)]
};

