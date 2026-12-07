==============================
 javascript remove all newlines  
==============================
// regex global match for all variants of newlines /\r?\n|\r/g  // example let foo = 'bar\nbar'; foo = foo.replace(/\r?\n|\r/g, " "); /* replace all newlines with a space */ console.log(foo); /* bar bar */
var stringWithLineBreaks = `  O boy   I've got   Breaks  `;  var stringWithoutLineBreaks = stringWithLineBreaks.replace(/(\r\n|\n|\r)/gm, "");//remove those line breaks
  
==============================
2556 at  Tue Oct 12 2021 13:30:28 GMT+0100 (GMT+01:00)
==============================
