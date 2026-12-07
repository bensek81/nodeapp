1629

Mon Oct 04 2021 19:27:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  node wait 10 seconds  ?

async function init() {
    console.log(1);
    await sleep(1000);
    console.log(2);
}

function sleep(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
} // one liner let sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

