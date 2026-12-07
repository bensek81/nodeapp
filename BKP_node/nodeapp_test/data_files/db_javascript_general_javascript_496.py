==============================
 array contains case insensitive javascript  
==============================
var array = ['I', 'hAve', 'theSe', 'ITEMs'],     query = 'these',     result = array.findIndex(item => query.toLowerCase() === item.toLowerCase());  console.log(result); // 2
arr.some(x => x.toLowerCase() == lookup.toLowerCase())
  
==============================
496 at  Tue Oct 12 2021 13:26:52 GMT+0100 (GMT+01:00)
==============================
