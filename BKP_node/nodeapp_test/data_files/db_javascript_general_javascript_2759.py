==============================
 javscript .split().reverse.joni  
==============================
//more compact way:  "my example text".split("").reverse().join("");
"this is a test string".split("").reverse().join("");
function reverse(str){     let reversed = "";          for (var i = str.length - 1; i >= 0; i--){               reversed += str[i];      }        return reversed; }
const solution = (str) => str.split("").reverse().join("");
  
==============================
2759 at  Tue Oct 12 2021 13:30:49 GMT+0100 (GMT+01:00)
==============================
