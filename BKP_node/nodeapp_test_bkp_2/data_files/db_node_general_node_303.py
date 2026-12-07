==============================
 frameworks  nodejs  how to return when child process is complete in node js  
==============================
var child = require('child_process').exec('python celulas.py')
child.stdout.pipe(process.stdout)
child.on('exit', function() {
  process.exit()
})var execSync = require('exec-sync');

var user = execSync('python celulas.py');  
==============================
303 at  Thu Oct 14 2021 20:40:33 GMT+0100 (GMT+01:00)
==============================
