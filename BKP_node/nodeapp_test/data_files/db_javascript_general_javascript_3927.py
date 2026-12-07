==============================
 random color in javascript  
==============================
'#'+Math.floor(Math.random()*16777215).toString(16);
function generateRandomColor() {    var letters = '0123456789ABCDEF';    var color = '#';    for (var i = 0; i < 6; i++) {      color += letters[Math.floor(Math.random() * 16)];    }    return color;  }    var randomColor=generateRandomColor();//"#F10531"
'#'+(0x1000000+(Math.random())*0xffffff).toString(16).substr(1,6)
var r = () => Math.random() * 256 >> 0; var color = `rgb(${r()}, ${r()}, ${r()})`;
var randomColor = Math.floor(Math.random()*16777215).toString(16);
const setBg = () => {   const randomColor = Math.floor(Math.random()*16777215).toString(16);   document.body.style.backgroundColor = "#" + randomColor;   color.innerHTML = "#" + randomColor; }  genNew.addEventListener("click", setBg); setBg();
  
==============================
3927 at  Tue Oct 12 2021 13:32:49 GMT+0100 (GMT+01:00)
==============================
