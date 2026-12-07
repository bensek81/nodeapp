==============================
 frameworks  nodejs  node sleep  
==============================
// one liner
await new Promise(resolve => setTimeout(resolve, 5000));

// or re-usable `sleep` function:
async function init() {
  console.log(1);
  await sleep(1000);
  console.log(2);
}

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}await sleep(1000)
function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}   
==============================
662 at  Thu Oct 14 2021 20:41:37 GMT+0100 (GMT+01:00)
==============================
