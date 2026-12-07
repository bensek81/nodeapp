==============================
 word count algorithm javascript  
==============================
function getWordCount() {  let map = {};for (let i = 0; i < array.length; i++) {    let item = array[i];    map[item] = (map[item] + 1) || 1;  }  return map;}getWordCount(array); // { apple: 3, orange: 2 }
  
==============================
4748 at  Tue Oct 12 2021 13:34:14 GMT+0100 (GMT+01:00)
==============================
