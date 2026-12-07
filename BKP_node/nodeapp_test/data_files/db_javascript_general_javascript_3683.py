==============================
 node js util promisify  
==============================
const util = require('util'); const fs = require('fs');  const stat = util.promisify(fs.stat);  async function callStat() {   const stats = await stat('.');   console.log(`This directory is owned by ${stats.uid}`); } 
  
==============================
3683 at  Tue Oct 12 2021 13:32:25 GMT+0100 (GMT+01:00)
==============================
