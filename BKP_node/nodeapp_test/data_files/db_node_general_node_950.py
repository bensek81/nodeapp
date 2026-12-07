==============================
 frameworks  nodejs  sleep in nodejs?  
==============================
await sleep(1000)
function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}   
==============================
950 at  Thu Oct 14 2021 20:42:13 GMT+0100 (GMT+01:00)
==============================
