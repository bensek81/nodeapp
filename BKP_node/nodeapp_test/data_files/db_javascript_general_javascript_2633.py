==============================
 javascript separate words by capital letter  
==============================
//capitalize only the first letter of the string.   function capitalizeFirstLetter(string) {      return string.charAt(0).toUpperCase() + string.slice(1);  }  //capitalize all words of a string.   function capitalizeWords(string) {      return string.replace(/(?:^|\s)\S/g, function(a) { return a.toUpperCase(); });  };
"thisIsATrickyOne".split(/(?=[A-Z])/); 
'ThisIsTheStringToSplit'.split(/(?=[A-Z])/); // positive lookahead to keep the capital letters 
//Updated  //capitalize only the first letter of the string.  function capitalizeFirstLetter(string) {     return string.charAt(0).toUpperCase() + string.slice(1); } //capitalize all words of a string.  function capitalizeWords(string) {     return string.replace(/(?:^|\s)\S/g, function(a) { return a.toUpperCase(); }); };
const capitalizeFirstLetter(string) =>  	string.charAt(0).toUpperCase() + string.slice(1).toLowerCase()
  
==============================
2633 at  Tue Oct 12 2021 13:30:36 GMT+0100 (GMT+01:00)
==============================
