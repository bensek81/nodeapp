230

Mon Oct 04 2021 19:24:22 GMT+0100 (GMT+01:00)

  code-examples  javascript  await setTimeout  ?

function timeout(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function sleep(fn, ...args) {
    await timeout(3000);
    return fn(...args);
}
await new Promise(resolve => setTimeout(resolve, 1000));

