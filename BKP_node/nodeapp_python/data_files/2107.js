2107

Mon Oct 04 2021 19:28:31 GMT+0100 (GMT+01:00)

  code-examples  javascript  write a javascript function that converts the first letter of every word to uppercase  ?

//capitalize only the first letter of the string.   function capitalizeFirstLetter(string) {      return string.charAt(0).toUpperCase() + string.slice(1);  }  //capitalize all words of a string.   function capitalizeWords(string) {      return string.replace(/(?:^|s)S/g, function(a) { return a.toUpperCase(); });  };

