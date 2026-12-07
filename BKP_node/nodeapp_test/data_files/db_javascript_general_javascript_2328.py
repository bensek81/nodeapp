==============================
 javascript get element width  
==============================
var width = document.getElementById('myID').offsetWidth;//includes margin,border,padding  var height = document.getElementById('myID'). offsetHeight;//includes margin,border,padding
// Get Content + Padding + Border let box = document.querySelector('div'); let width = box.offsetWidth; let height = box.offsetHeight;  // Get Content + Padding only let box = document.querySelector('div'); let width = box.clientWidth; let height = box.clientHeight;
document.getElementById("myElID").style.width = "100px";
int screenHeight = screenSize.height; int screenWidth = screenSize.width;
  
==============================
2328 at  Tue Oct 12 2021 13:30:05 GMT+0100 (GMT+01:00)
==============================
