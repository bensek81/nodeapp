==============================
 frameworks  nodejs  node js find directory change directory  
==============================
// get current directory 
var cur_dir = process.cwd();
console.log(cur_dir);
// change current directory

process.chdir('C:\\Projects\\experiments');
console.log(process.cwd()); 

// path.join for cross-platform paths:
const path = require('path');
process.chdir(path.join('C:', 'Projects', 'experiments'));
console.log(process.cwd()); 
process.exit();  
==============================
527 at  Thu Oct 14 2021 20:41:00 GMT+0100 (GMT+01:00)
==============================
