==============================
 js switch case  
==============================
switch(expression) {   case x:     // code block     break;   case y:     // code block     break;   default:     // code block }
switch (a) {     case 1:         alert('case 1 executed');         break;     case 2:         alert("case 2 executed");         break;    case 3:         alert("case 3 executed");         break;     case 4:         alert("case 4 executed");         break;     default:         alert("default case executed"); }
//javascript multiple case switch statement  var color = "yellow";  var darkOrLight="";  switch(color) {      case "yellow":case "pink":case "orange":          darkOrLight = "Light";          break;      case "blue":case "purple":case "brown":          darkOrLight = "Dark";          break;      default:          darkOrLight = "Unknown";  }    //darkOrLight="Light"
let color = "black";  switch(color){     case "red":         console.log("color is red");         break;     case "white":         console.log("color is white");         break;     case "black":         console.log("color is black");         break;     default:         console.log("unknow color"); }
function whatToDrink(time){     var drink ;           switch (time) {             case "morning":               drink = "Tea";               break;             case "evening":               drink = "Shake";               break;             default:               drink="Water";              }   	return drink; } console.log(whatToDrink("morning")) //Tea console.log(whatToDrink("evening")) //Shake console.log(whatToDrink("night"))   //Water console.log(whatToDrink("daytime")) //Water
var myvalue='val1';//or other values; val2 val3 valx switch(myvalue) {   case 'val1':       	console.log('var myvalue is '+ myvalue);     	//other code ...     break;   case 'val2':     	console.log('var myvalue is '+ myvalue);     	//other code ...     break;   default:     	// when all the other values not covered with cases above     	// other code ... }
  
==============================
3386 at  Tue Oct 12 2021 13:31:52 GMT+0100 (GMT+01:00)
==============================
