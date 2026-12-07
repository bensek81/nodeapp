==============================
 write a javascript function that converts the first letter of every word to uppercase  
==============================
//capitalize only the first letter of the string.   function capitalizeFirstLetter(string) {      return string.charAt(0).toUpperCase() + string.slice(1);  }  //capitalize all words of a string.   function capitalizeWords(string) {      return string.replace(/(?:^|\s)\S/g, function(a) { return a.toUpperCase(); });  };
  
==============================
4755 at  Tue Oct 12 2021 13:34:14 GMT+0100 (GMT+01:00)
==============================
