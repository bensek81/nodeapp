==============================
 touppercase  
==============================
//capitalize only the first letter of the string.   function capitalizeFirstLetter(string) {      return string.charAt(0).toUpperCase() + string.slice(1);  }  //capitalize all words of a string.   function capitalizeWords(string) {      return string.replace(/(?:^|\s)\S/g, function(a) { return a.toUpperCase(); });  };
const names = ['Ali', 'Atta', 'Alex', 'John'];  const uppercased = names.map(name => name.toUpperCase());  console.log(uppercased);  // ['ALI', 'ATTA', 'ALEX', 'JOHN'] 
  
==============================
4553 at  Tue Oct 12 2021 13:33:51 GMT+0100 (GMT+01:00)
==============================
