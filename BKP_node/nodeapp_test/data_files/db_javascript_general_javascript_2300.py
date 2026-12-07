==============================
 javascript generate random color site:stackoverflow.com  
==============================
function generateRandomColor() {    var letters = '0123456789ABCDEF';    var color = '#';    for (var i = 0; i < 6; i++) {      color += letters[Math.floor(Math.random() * 16)];    }    return color;  }    var randomColor=generateRandomColor();//"#F10531"
  
==============================
2300 at  Tue Oct 12 2021 13:30:02 GMT+0100 (GMT+01:00)
==============================
