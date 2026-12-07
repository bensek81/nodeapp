==============================
 js generate random color  
==============================
'#'+Math.floor(Math.random()*16777215).toString(16);
function generateRandomColor() {    var letters = '0123456789ABCDEF';    var color = '#';    for (var i = 0; i < 6; i++) {      color += letters[Math.floor(Math.random() * 16)];    }    return color;  }    var randomColor=generateRandomColor();//"#F10531"
var randomColor = '#'+Math.floor(Math.random()*16777215).toString(16); //generates a random color -> #56eec7
'#'+(0x1000000+(Math.random())*0xffffff).toString(16).substr(1,6)
var randomColor = Math.floor(Math.random()*16777215).toString(16);
function get_random_color()  {     var color = "";     for(var i = 0; i < 3; i++) {         var sub = Math.floor(Math.random() * 256).toString(16);         color += (sub.length == 1 ? "0" + sub : sub);     }     return "#" + color; }  function get_rand_color() {     var color = Math.floor(Math.random() * Math.pow(256, 3)).toString(16);     while(color.length < 6) {         color = "0" + color;     }     return "#" + color; } 
  
==============================
3212 at  Tue Oct 12 2021 13:31:34 GMT+0100 (GMT+01:00)
==============================
