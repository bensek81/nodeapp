==============================
 javascript capitalize string  
==============================
//capitalize only the first letter of the string.   function capitalizeFirstLetter(string) {      return string.charAt(0).toUpperCase() + string.slice(1);  }  //capitalize all words of a string.   function capitalizeWords(string) {      return string.replace(/(?:^|\s)\S/g, function(a) { return a.toUpperCase(); });  };
var str = "Hello World!"; var res = str.toUpperCase();  //HELLO WORLD!
const lower = 'this is an entirely lowercase string'; const upper = lower.charAt(0).toUpperCase() + lower.substring(1);
const name = 'flavio' const nameCapitalized = name.charAt(0).toUpperCase() + name.slice(1) 
const toCapitalCase = (string) => {     return string.charAt(0).toUpperCase() + string.slice(1); };
With performance metrics...  // 10,889,187 operations/sec function capitalizeFirstLetter(string) {     return string[0].toUpperCase() + string.slice(1); }  // 10,875,535 operations/sec function capitalizeFirstLetter(string) {     return string.charAt(0).toUpperCase() + string.slice(1); }  // 4,632,536 operations/sec function capitalizeFirstLetter(string) {     return string.replace(/^./, string[0].toUpperCase()); }  // 1,977,828 operations/sec String.prototype.capitalizeFirstLetter = function() {     return this.charAt(0).toUpperCase() + this.slice(1); } 
  
==============================
2106 at  Tue Oct 12 2021 13:29:41 GMT+0100 (GMT+01:00)
==============================
