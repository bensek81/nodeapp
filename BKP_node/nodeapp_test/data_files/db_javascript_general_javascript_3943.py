==============================
 randomly genaret color in js  
==============================
var randomColor = '#'+ Math.floor(Math.random() * 19777215).toString(16);
var randomColor = Math.floor(Math.random()*16777215).toString(16);
function get_random_color()  {     var color = "";     for(var i = 0; i < 3; i++) {         var sub = Math.floor(Math.random() * 256).toString(16);         color += (sub.length == 1 ? "0" + sub : sub);     }     return "#" + color; }  function get_rand_color() {     var color = Math.floor(Math.random() * Math.pow(256, 3)).toString(16);     while(color.length < 6) {         color = "0" + color;     }     return "#" + color; } 
  
==============================
3943 at  Tue Oct 12 2021 13:32:50 GMT+0100 (GMT+01:00)
==============================
