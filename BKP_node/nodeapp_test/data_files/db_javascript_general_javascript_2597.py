==============================
 javascript replace newline with br  
==============================
function nl2br(str){   return str.replace(/(?:\r\n|\r|\n)/g, '<br>');  }  var stringWithNewLines= `Well this is a  a very broken  sentance`;  var stringWithBrs=nl2br(stringWithNewLines);  // stringWithBrs= "Well this is a<br>a very <br>broken<br>sentance"
var str = $("#mydiv").html(); var regex = /<br\s*[\/]?>/gi; $("#mydiv").html(str.replace(regex, "\n"));
  
==============================
2597 at  Tue Oct 12 2021 13:30:33 GMT+0100 (GMT+01:00)
==============================
