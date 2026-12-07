==============================
 frameworks  nodejs  how to wait for an exec command to fininsh in nodejs  
==============================
const exec = require('child_process').exec;

function os_func() {
    this.execCommand = function(cmd, callback) {
        exec(cmd, (error, stdout, stderr) => {
            if (error) {
                console.error(`exec error: ${error}`);
                return;
            }

            callback(stdout);
        });
    }
}
var os = new os_func();

os.execCommand('SomeCommand', function (returnvalue) {
    // Here you can get the return value
});  
==============================
334 at  Thu Oct 14 2021 20:40:37 GMT+0100 (GMT+01:00)
==============================
