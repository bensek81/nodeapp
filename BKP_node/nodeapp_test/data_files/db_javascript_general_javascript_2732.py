==============================
 javascript uppercase first character of each word  
==============================
//capitalize only the first letter of the string.   function capitalizeFirstLetter(string) {      return string.charAt(0).toUpperCase() + string.slice(1);  }  //capitalize all words of a string.   function capitalizeWords(string) {      return string.replace(/(?:^|\s)\S/g, function(a) { return a.toUpperCase(); });  };
function capitalizeFirstLetter(string) {   return string.charAt(0).toUpperCase() + string.slice(1); }  console.log(capitalizeFirstLetter('foo bar bag')); // Foo
const uppercaseWords = str => str.replace(/^(.)|\s+(.)/g, c => c.toUpperCase());  // Example uppercaseWords('hello world');      // 'Hello World'
  
==============================
2732 at  Tue Oct 12 2021 13:30:46 GMT+0100 (GMT+01:00)
==============================
