==============================
 remove accesnt and simbols and paranthesis from text js  
==============================
//Normalize diacritics characters from originalText var originalText = "&eacute;&agrave;&ccedil;&egrave;&ntilde;" var result = originalText.normalize('NFD').replace(/[\u0300-\u036f]/g, "") console.log(result)
var originalText = "&eacute;&agrave;&ccedil;&egrave;&ntilde;" var result = originalText.normalize('NFD').replace(/[\u0300-\u036f]/g, "") console.log(result)
  
==============================
4199 at  Tue Oct 12 2021 13:33:16 GMT+0100 (GMT+01:00)
==============================
