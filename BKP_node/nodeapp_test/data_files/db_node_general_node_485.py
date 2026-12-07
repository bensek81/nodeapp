==============================
 frameworks  nodejs  node js async delay  
==============================
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

(async () => {
  console.log('1');
  await delay(1000);
  console.log('2');
})();const { promisify } = require('util');

const delay = promisify(setTimeout);

// Usage:
(async () => {
  console.log('1');
  await delay(1000);
  console.log('2');
})();  
==============================
485 at  Thu Oct 14 2021 20:40:54 GMT+0100 (GMT+01:00)
==============================
