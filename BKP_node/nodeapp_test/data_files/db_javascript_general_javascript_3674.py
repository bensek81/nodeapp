==============================
 node js delete folder with files  
==============================
const fs = require('fs');  // directory path const dir = 'temp';  // delete directory recursively try {     fs.rmdirSync(dir, { recursive: true });      console.log(`${dir} is deleted!`); } catch (err) {     console.error(`Error while deleting ${dir}.`); }
fs.unlink('./node/myText.txt',function(){     fs.rmdir('node'); });
  
==============================
3674 at  Tue Oct 12 2021 13:32:24 GMT+0100 (GMT+01:00)
==============================
