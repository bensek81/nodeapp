const {
    exec
} = require("child_process");
exec("cat index.js", (error, data, getter) => {
    if (error) {
        console.log("error", error.message);
        return;
    }
    if (getter) {
        console.log("data", data);
        return;
    }
    console.log("data", data);

});

//  You can use 'exec' this way

//  LINUX EXAMPLE

exec("ls -la", (error, stdout, stderr) => {
    if (error) {
        console.log(`error: ${error.message}`);
        return;
    }
    if (stderr) {
        console.log(`stderr: ${stderr}`);
        return;
    }
    console.log(`stdout: ${stdout}`);
});

exec('ls | grep js', (err, stdout, stderr) => {
    if (err) {

        // some err occurred    
        console.error(err)
    } else {

        //  the *entire* stdout and stderr (buffered)   
        console.log(`stdout: ${stdout}`);
        console.log(`stderr: ${stderr}`);
    }
});

console.clear();