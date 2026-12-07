1620

Mon Oct 04 2021 19:27:29 GMT+0100 (GMT+01:00)

  code-examples  javascript  node execute shell commands  ?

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

