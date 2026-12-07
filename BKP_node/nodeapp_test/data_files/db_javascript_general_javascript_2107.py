==============================
 javascript capitalize words  
==============================
//capitalize only the first letter of the string.   function capitalizeFirstLetter(string) {      return string.charAt(0).toUpperCase() + string.slice(1);  }  //capitalize all words of a string.   function capitalizeWords(string) {      return string.replace(/(?:^|\s)\S/g, function(a) { return a.toUpperCase(); });  };
function capitalizeName(name) {   return name.replace(/\b(\w)/g, s => s.toUpperCase()); }  
//Updated  //capitalize only the first letter of the string.  function capitalizeFirstLetter(string) {     return string.charAt(0).toUpperCase() + string.slice(1); } //capitalize all words of a string.  function capitalizeWords(string) {     return string.replace(/(?:^|\s)\S/g, function(a) { return a.toUpperCase(); }); };
myString = 'the quick green alligator...'; myString.replace(/^\w/, (c) => c.toUpperCase());  myString = '    the quick green alligator...'; myString.trim().replace(/^\w/, (c) => c.toUpperCase());
const capitalizeFirstLetter(string) =>  	string.charAt(0).toUpperCase() + string.slice(1).toLowerCase()
function capitalize(paragraph) {   const paragraphCleaned = paragraph.replace(/\s{2,}/, " ")   const paragraphSplitted = paragraphCleaned.split(" ")   const capitalized = paragraphSplitted.map((word) => word.charAt(0).toUpperCase() + word.slice(1))   return capitalized.join(" ") }
  
==============================
2107 at  Tue Oct 12 2021 13:29:42 GMT+0100 (GMT+01:00)
==============================
