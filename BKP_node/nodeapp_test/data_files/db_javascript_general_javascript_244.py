==============================
 Replace With Alphabet Position  
==============================
function alphabetPosition(text) {   var result = "";   for (var i = 0; i < text.length; i++) {     var code = text.toUpperCase().charCodeAt(i)     if (code > 64 && code < 91) result += (code - 64) + " ";   }    return result.slice(0, result.length - 1); } console.log(alphabetPosition("The sunset sets at twelve o' clock."));
  
==============================
244 at  Tue Oct 12 2021 13:26:25 GMT+0100 (GMT+01:00)
==============================
