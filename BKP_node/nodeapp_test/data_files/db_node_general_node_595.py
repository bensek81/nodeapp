==============================
 frameworks  nodejs  node js util promisify  
==============================
const util = require('util');
const fs = require('fs');

const stat = util.promisify(fs.stat);

async function callStat() {
  const stats = await stat('.');
  console.log(`This directory is owned by ${stats.uid}`);
}
  
==============================
595 at  Thu Oct 14 2021 20:41:30 GMT+0100 (GMT+01:00)
==============================
