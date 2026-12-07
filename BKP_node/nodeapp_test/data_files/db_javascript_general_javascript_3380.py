==============================
 js string replaceall  
==============================
// Chrome 85+ str.replaceAll(val, replace_val); // Older browsers str.replace(/val/g, replace_val);
const p = 'The quick brown fox jumps over the lazy dog. If the dog reacted, was it really lazy?';  console.log(p.replaceAll('dog', 'monkey')); // expected output: "The quick brown fox jumps over the lazy monkey. If the monkey reacted, was it really lazy?"
var str = "JavaScript replace method test"; var res = str.replace("test", "success");   //res = Javscript replace method success
const p = 'The quick brown fox jumps over the lazy dog. If the dog reacted, was it really lazy?';  console.log(p.replaceAll('dog', 'monkey'));  // expected output: "The quick brown fox jumps over the lazy monkey. If the monkey reacted, was it really lazy?"    
str.replace(/abc/g, '');
//as of August 2020, not supported on older browsers str.replaceAll("abc","def")
  
==============================
3380 at  Tue Oct 12 2021 13:31:51 GMT+0100 (GMT+01:00)
==============================
