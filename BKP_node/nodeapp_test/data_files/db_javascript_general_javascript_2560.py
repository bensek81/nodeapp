==============================
 javascript remove diacritics  
==============================
//Normalize diacritics characters from originalText var originalText = "&eacute;&agrave;&ccedil;&egrave;&ntilde;" var result = originalText.normalize('NFD').replace(/[\u0300-\u036f]/g, "") console.log(result)
var accentArray = ["&aacute;","&agrave;","&atilde;","&acirc;","&eacute;","&egrave;","&ecirc;","&iacute;","&igrave;","&icirc;","&otilde;","&oacute;","&ograve;","&ocirc;","&uacute;","&ugrave;","&ucirc;"] var stringToCheck = "&aacute;eiou"  for(var i=0; i < stringToCheck.length; i++){     for(var j=0; j < accentArray.length; j++){         if(stringToCheck[i] === accentArray[j]){             alert("String has accents!");         }     } }
  
==============================
2560 at  Tue Oct 12 2021 13:30:29 GMT+0100 (GMT+01:00)
==============================
