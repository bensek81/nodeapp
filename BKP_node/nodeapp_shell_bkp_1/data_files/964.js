964

Mon Oct 04 2021 19:25:46 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript check if all capital letter  ?

function isUpper(str) {
    return !/[a-z]/.test(str) && /[A-Z]/.test(str);
}
isUpper("FOO"); //true isUpper("bar"); //false isUpper("123"); //false isUpper("123a"); //false isUpper("123A"); //true isUpper("A123"); //true isUpper(""); //false 
var regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!#*?])(?=.{8,})/;

