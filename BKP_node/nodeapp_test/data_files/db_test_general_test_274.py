==============================
 Javascript Generate Random Colo  
==============================
function generateRandomColor() {    var letters = '0123456789ABCDEF';    var color = '#';    for (var i = 0; i < 6; i++) {      color += letters[Math.floor(Math.random() * 16)];    }    return color;  }    var randomColor=generateRandomColor();//"#F10531"
  
==============================
274 at  Mon Oct 11 2021 12:22:25 GMT+0100 (GMT+01:00)
==============================
