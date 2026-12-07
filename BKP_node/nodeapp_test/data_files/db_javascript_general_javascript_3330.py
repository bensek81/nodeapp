==============================
 js regex valid name  
==============================
//^[a-z\u00C0-\u02AB'&acute;`]+\.?\s([a-z\u00C0-\u02AB'&acute;`]+\.?\s?)+$  function isValidName(myval) {     var validCharactersRegex = /^[a-z\u00C0-\u02AB'&acute;`]+\.?\s([a-z\u00C0-\u02AB'&acute;`]+\.?\s?)+$/;       return validCharactersRegex.test(myval.trim()); } 
  
==============================
3330 at  Tue Oct 12 2021 13:31:46 GMT+0100 (GMT+01:00)
==============================
