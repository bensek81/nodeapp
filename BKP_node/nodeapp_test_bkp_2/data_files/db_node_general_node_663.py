==============================
 frameworks  nodejs  node spawn  
==============================
const { spawn } = require('child_process');
const ls = spawn('ls', ['-lh', '/usr']);

ls.stdout.on('data', (data) => {
  console.log(`stdout: ${data}`);
});

ls.stderr.on('data', (data) => {
  console.error(`stderr: ${data}`);
});

ls.on('close', (code) => {
  console.log(`child process exited with code ${code}`);
});
var child = require('child_process').exec('python celulas.py')
child.stdout.pipe(process.stdout)
child.on('exit', function() {
  process.exit()
})var execSync = require('exec-sync');

var user = execSync('python celulas.py');  
==============================
663 at  Thu Oct 14 2021 20:41:38 GMT+0100 (GMT+01:00)
==============================
