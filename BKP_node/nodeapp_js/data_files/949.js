949

Mon Oct 04 2021 19:25:44 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript async await for x seconds  ?

function timeout(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function sleep(fn, ...args) {
    await timeout(3000);
    return fn(...args);
}

