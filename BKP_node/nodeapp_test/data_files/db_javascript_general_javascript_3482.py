==============================
 local storage javascript array  
==============================
//storing array in localStorage  var colors = ["red","blue","green"];  localStorage.setItem("my_colors", JSON.stringify(colors)); //store colors  var storedColors = JSON.parse(localStorage.getItem("my_colors")); //get them back
var names = []; names[0] = prompt("New member name?"); localStorage.setItem("names", JSON.stringify(names));  //... var storedNames = JSON.parse(localStorage.getItem("names"));
// Guardar el array en el localStorage  // El arreglo: var array = [1, 2, 3]; // Se guarda en localStorage despues de JSON stringificarlo  localStorage.setItem('myArray', JSON.stringify(array));  // Obtener el arreglo de localStorage  var array = localStorage.getItem('myArray'); // Se parsea para poder ser usado en js con JSON.parse :) array = JSON.parse(array);
  
==============================
3482 at  Tue Oct 12 2021 13:32:04 GMT+0100 (GMT+01:00)
==============================
