==============================
 javascript remove line breaks from string  
==============================
// regex global match for all variants of newlines /\r?\n|\r/g  // example let foo = 'bar\nbar'; foo = foo.replace(/\r?\n|\r/g, " "); /* replace all newlines with a space */ console.log(foo); /* bar bar */
var stringWithLineBreaks = `  O boy   I've got   Breaks  `;  var stringWithoutLineBreaks = stringWithLineBreaks.replace(/(\r\n|\n|\r)/gm, "");//remove those line breaks
String.replace(/(\r\n|\n|\r)/gm," ")
  
==============================
2574 at  Tue Oct 12 2021 13:30:30 GMT+0100 (GMT+01:00)
==============================
