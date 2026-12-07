==============================
 frameworks  nodejs  how to delete a folder using node js  
==============================
fs.rmdirSync(dir, { recursive: true });const fs = require('fs');

// directory path
const dir = 'temp';

// delete directory recursively
try {
    fs.rmdirSync(dir, { recursive: true });

    console.log(`${dir} is deleted!`);
} catch (err) {
    console.error(`Error while deleting ${dir}.`);
}fs.unlink('./node/myText.txt',function(){
    fs.rmdir('node');
});  
==============================
247 at  Thu Oct 14 2021 20:40:27 GMT+0100 (GMT+01:00)
==============================
