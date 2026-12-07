1935

Mon Oct 04 2021 19:28:10 GMT+0100 (GMT+01:00)

  code-examples  javascript  settimeout nodejs await  ?

function timeout(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function sleep(fn, ...args) {
    await timeout(3000);
    return fn(...args);
}

