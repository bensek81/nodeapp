==============================
 remove multiple values from array javascript  
==============================
var colors=["red","green","blue","yellow"];  //loop back-words through array when removing items like so:  for (var i = colors.length - 1; i >= 0; i--) {      if (colors[i] === "green" || colors[i] === "blue") {           colors.splice(i, 1);      }  }  //colors is now &Acirc; ["red", "yellow"]
const nums = [1, 2, 3, 4, 5, 6]; const remove = [1, 2, 4, 6];  function removeFromArray(original, remove) {   return original.filter(value => !remove.includes(value)); }
var ar = ['zero', 'one', 'two', 'three'];ar.shift(); // returns "zero"console.log( ar ); // ["one", "two", "three"]
const colors=["red","green","blue","yellow"]; let index = colors.length - 1; while (index >= 0) {   	if (['green', 'blue'].indexOf(colors[index]) > (-1)) {     	colors.splice(index, 1);   	}   	index -= 1; }
var ar = [1, 2, 3, 4, 5, 6];ar.pop(); // returns 6console.log( ar ); // [1, 2, 3, 4, 5]
var ar = [1, 2, 3, 4, 5, 6];ar.length = 4; // set length to remove elementsconsole.log( ar ); // [1, 2, 3, 4]
  
==============================
4231 at  Tue Oct 12 2021 13:33:20 GMT+0100 (GMT+01:00)
==============================
