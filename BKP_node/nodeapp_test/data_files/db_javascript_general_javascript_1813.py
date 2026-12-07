==============================
 how to replace all characters in a string javascript  
==============================
const string = "a, b, c, d, e, f"; string.replace(/,/g, ''); console.log(string) //a b c d e f 
var res = str.replace("find", "replace");
function replaceAll(str, find, replace) {      var escapedFind=find.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, "\\$1");      return str.replace(new RegExp(escapedFind, 'g'), replace);  }  //usage example  var sentence="How many shots did Bill take last night? That Bill is so crazy!";  var blameSusan=replaceAll(sentence,"Bill","Susan"); 
let a = "How to search and replace a char in a string"; while (a.search(" ", "")) {    a = a.replace(" ", ""); } console.log(a);
  
==============================
1813 at  Tue Oct 12 2021 13:29:11 GMT+0100 (GMT+01:00)
==============================
