==============================
 frameworks  nodejs  settimeout nodejs await  
==============================
function timeout(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function sleep(fn, ...args) {
    await timeout(3000);
    return fn(...args);
}
  
==============================
944 at  Thu Oct 14 2021 20:42:11 GMT+0100 (GMT+01:00)
==============================
