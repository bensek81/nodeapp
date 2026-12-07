==============================
 for loop on a array  
==============================
var colors = ["red","blue","green"];  for (var i = 0; i < colors.length; i++) {      console.log(colors[i]);  }
var array = [1, 2, 3, 4, 5]; // made an array  for (var i = 0; array[i]; i++) // browse your array with this simple condition on index 	console.log('element '+i+' = '+array[i]);  //output: element 0 = 1 element 1 = 2 element 2 = 3 element 3 = 4 element 4 = 5
var colors = ['red', 'green', 'blue']; 	 	colors.forEach((color, colorIndex) => {      console.log(colorIndex + ". " + color);      });
<!DOCTYPE html> <html> <body>  <h2>JavaScript For Loop</h2>  <p id="demo"></p>  <script> const cars = ["BMW", "Volvo", "Saab", "Ford"];  let i = 0; let len = cars.length; let text = "";  for (; i < len; ) {   text += cars[i] + "<br>";   i++; } document.getElementById("demo").innerHTML = text; </script>  </body> </html> 
let colors = ['red', 'green', 'blue']; for (const color of colors){     console.log(color); }
let array = ["loop", "this", "array"]; // input array variable for (let i = 0; i < array.length; i++) { // iteration over input 	console.log(array[i]); // logs the elements from the current input }
  
==============================
1253 at  Tue Oct 12 2021 13:28:15 GMT+0100 (GMT+01:00)
==============================
