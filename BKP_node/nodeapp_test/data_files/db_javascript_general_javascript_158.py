==============================
 Javascript Generate Random Colo  
==============================
function generateRandomColor() {    var letters = '0123456789ABCDEF';    var color = '#';    for (var i = 0; i < 6; i++) {      color += letters[Math.floor(Math.random() * 16)];    }    return color;  }    var randomColor=generateRandomColor();//"#F10531"
  
==============================
158 at  Tue Oct 12 2021 13:26:16 GMT+0100 (GMT+01:00)
==============================
