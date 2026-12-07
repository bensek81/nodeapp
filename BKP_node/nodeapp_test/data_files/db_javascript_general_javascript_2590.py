==============================
 javascript replace \n  
==============================
function nl2br(str){   return str.replace(/(?:\r\n|\r|\n)/g, '<br>');  }  var stringWithNewLines= `Well this is a  a very broken  sentance`;  var stringWithBrs=nl2br(stringWithNewLines);  // stringWithBrs= "Well this is a<br>a very <br>broken<br>sentance"
var r = "I\nam\nhere"; var s = r.replace(/\n/g,' ');
  
==============================
2590 at  Tue Oct 12 2021 13:30:32 GMT+0100 (GMT+01:00)
==============================
