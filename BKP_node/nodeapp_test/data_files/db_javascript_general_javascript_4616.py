==============================
 uppercase string in js  
==============================
//capitalize only the first letter of the string.   function capitalizeFirstLetter(string) {      return string.charAt(0).toUpperCase() + string.slice(1);  }  //capitalize all words of a string.   function capitalizeWords(string) {      return string.replace(/(?:^|\s)\S/g, function(a) { return a.toUpperCase(); });  };
var str = "Hello World!"; var res = str.toUpperCase();  //HELLO WORLD!
  
==============================
4616 at  Tue Oct 12 2021 13:33:59 GMT+0100 (GMT+01:00)
==============================
