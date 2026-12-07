==============================
 javascript count words in string  
==============================
var str = "your long string with many words."; var wordCount = str.match(/(\w+)/g).length; alert(wordCount); //6  //    \w+    between one and unlimited word characters //    /g     greedy - don't stop after the first match
  
==============================
2187 at  Tue Oct 12 2021 13:29:49 GMT+0100 (GMT+01:00)
==============================
